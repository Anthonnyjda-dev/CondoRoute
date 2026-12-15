import re

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


@pytest.fixture
def setup_app(tmp_path, monkeypatch):
    from app import main
    from app.core import Access, Audit, Base, Condo, House, User, hash_password

    engine = create_engine(
        f"sqlite:///{tmp_path / 'users.sqlite'}",
        connect_args={"check_same_thread": False},
    )
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)
    password = "Senha-apenas-para-testes-2026"
    roles = ["superadmin", "superadmin", "admin", "porter", "admin", "porter"]
    with sessions() as db:
        db.add_all([Condo(id=1, name="Condomínio de teste A"), Condo(id=2, name="Condomínio de teste B")])
        db.flush()
        password_hash = hash_password(password)
        for uid, role in enumerate(roles, start=1):
            db.add(User(id=uid, name=f"Usuário de teste {uid}", email=f"u{uid}@example.test",
                        role=role, condo_id=None if uid < 3 else (1 if uid < 5 else 2),
                        password_hash=password_hash))
        db.add(House(id=1, condo_id=1, block="T", number="1", lat=0, lng=0))
        db.flush()
        db.add(Access(condo_id=1, house_id=1, token="token-apenas-de-teste"))
        db.add(Audit(condo_id=1, user_id=4, action="historical.test", detail="Preservar"))
        db.commit()

    def db_override():
        with sessions() as db:
            yield db

    monkeypatch.setattr(main, "bootstrap", lambda: None)
    main.app.dependency_overrides[main.db_dep] = db_override

    def login(client, uid):
        token = csrf(client.get("/login"))
        area = "porter" if roles[uid - 1] == "porter" else "admin"
        response = client.post("/login", data={"email": f"u{uid}@example.test",
                               "password": password, "area": area,
                               "csrf_token": token}, follow_redirects=False)
        assert response.status_code == 303
        return csrf(client.get("/dashboard"))

    yield main.app, sessions, login
    main.app.dependency_overrides.clear()
    engine.dispose()


def csrf(response):
    assert response.status_code == 200
    return re.search(r'name="csrf_token" value="([^"]+)"', response.text).group(1)


@pytest.mark.parametrize("actor,target", [(1, 4), (1, 5), (1, 2), (3, 4)])
def test_authorized_deletion_preserves_other_records(setup_app, actor, target):
    from app.core import Access, Audit, Condo, House, User

    app, sessions, login = setup_app
    with TestClient(app) as client:
        token = login(client, actor)
        confirmation = client.get(f"/users/{target}/delete")
        assert confirmation.status_code == 200
        assert f"u{target}@example.test" in confirmation.text
        with sessions() as db:
            assert db.get(User, target) is not None  # GET never deletes.
        response = client.post(f"/users/{target}/delete", data={
            "csrf_token": token, "confirm_delete": "true"}, follow_redirects=False)
        assert response.status_code == 303
        assert response.headers["location"] == "/usuarios?success=user_deleted"
    with sessions() as db:
        assert db.get(User, target) is None
        assert db.query(User).count() == 5
        assert db.query(Condo).count() == 2
        assert db.query(House).count() == 1
        assert db.query(Access).count() == 1
        assert db.query(Audit).filter_by(action="historical.test").count() == 1
        event = db.query(Audit).filter_by(action="user.delete").one()
        assert event.user_id == actor
        assert event.detail.startswith(f"id={target} ")
        assert event.condo_id == (None if target == 2 else (2 if target == 5 else 1))


@pytest.mark.parametrize("actor,target,status", [
    (3, 6, 404), (3, 5, 404), (3, 1, 404), (4, 6, 403), (1, 1, 409), (3, 3, 409), (1, 999, 404)
])
def test_rejected_deletion_in_get_and_post(setup_app, actor, target, status):
    from app.core import Audit, User

    app, sessions, login = setup_app
    with TestClient(app) as client:
        token = login(client, actor)
        assert client.get(f"/users/{target}/delete").status_code == status
        assert client.post(f"/users/{target}/delete", data={
            "csrf_token": token, "confirm_delete": "true"}).status_code == status
    with sessions() as db:
        assert db.query(User).count() == 6
        assert db.query(Audit).filter_by(action="user.delete").count() == 0


@pytest.mark.parametrize("payload,status", [
    ({"csrf_token": "invalid", "confirm_delete": "true"}, 403),
    ({"confirm_delete": "true"}, 422),
    ({"confirm_delete": "false"}, 422),
    ({}, 422),
])
def test_csrf_and_explicit_confirmation_required(setup_app, payload, status):
    from app.core import User

    app, sessions, login = setup_app
    with TestClient(app) as client:
        token = login(client, 1)
        data = dict(payload)
        if "csrf_token" not in data and data != {"confirm_delete": "true"}:
            data["csrf_token"] = token
        assert client.post("/users/4/delete", data=data).status_code == status
    with sessions() as db:
        assert db.get(User, 4) is not None


def test_deleted_user_loses_existing_session_and_login(setup_app):
    app, _, login = setup_app
    with TestClient(app) as operator, TestClient(app) as porter:
        token = login(operator, 1)
        login(porter, 4)
        assert porter.get("/portaria").status_code == 200
        assert operator.post("/users/4/delete", data={"csrf_token": token,
                             "confirm_delete": "true"}, follow_redirects=False).status_code == 303
        assert porter.get("/portaria").status_code == 401
        token = csrf(porter.get("/login"))
        response = porter.post("/login", data={"email": "u4@example.test",
                               "password": "Senha-apenas-para-testes-2026", "csrf_token": token})
        assert "E-mail ou senha inválidos" in response.text


def test_user_list_only_offers_permitted_actions(setup_app):
    app, _, login = setup_app
    with TestClient(app) as client:
        login(client, 3)
        response = client.get("/usuarios")
        assert '/users/4/delete' in response.text
        assert '/users/3/delete' not in response.text
        assert '/users/6/delete' not in response.text
        assert "Sua conta" in response.text


def test_anonymous_requests_cannot_delete(setup_app):
    app, _, _ = setup_app
    with TestClient(app) as client:
        assert client.get("/users/4/delete").status_code == 401
        assert client.post("/users/4/delete", data={"csrf_token": "test",
                           "confirm_delete": "true"}).status_code == 401


def test_last_active_superadmin_cannot_delete_self(setup_app):
    from app.core import User

    app, sessions, login = setup_app
    with sessions() as db:
        db.get(User, 2).active = False
        db.commit()
    with TestClient(app) as client:
        token = login(client, 1)
        assert client.post("/users/1/delete", data={"csrf_token": token,
                           "confirm_delete": "true"}).status_code == 409
    with sessions() as db:
        assert db.query(User).filter_by(role="superadmin", active=True).count() == 1
