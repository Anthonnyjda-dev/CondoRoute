import re

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


@pytest.fixture
def setup_app(tmp_path, monkeypatch):
    from app import main
    from app.core import Base, Condo, Gate, House, User, hash_password

    engine = create_engine(f"sqlite:///{tmp_path / 'roles.sqlite'}", connect_args={"check_same_thread": False})
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)
    with sessions() as db:
        db.add_all([Condo(id=1, name="Condomínio A"), Condo(id=2, name="Condomínio B")])
        db.flush()
        for uid, role, condo_id in ((1, "superadmin", None), (2, "admin", 1), (3, "porter", 1)):
            db.add(User(id=uid, name=f"Teste {uid}", email=f"u{uid}@example.test",
                        password_hash=hash_password("senha-ficticia-de-teste"), role=role, condo_id=condo_id))
        db.add_all([House(id=1, condo_id=1, block="A", number="1", lat=0, lng=0),
                    House(id=2, condo_id=2, block="B", number="2", lat=0, lng=0)])
        db.add_all([Gate(id=1, condo_id=1, name="Portaria A"), Gate(id=2, condo_id=2, name="Portaria B")])
        db.commit()

    def db_override():
        with sessions() as db:
            yield db

    monkeypatch.setattr(main, "bootstrap", lambda: None)
    main.app.dependency_overrides[main.db_dep] = db_override
    yield main.app, sessions
    main.app.dependency_overrides.clear()
    engine.dispose()


def login(client, uid, area):
    page = client.get("/login")
    token = re.search(r'name="csrf_token" value="([^"]+)"', page.text).group(1)
    return client.post("/login", data={"email": f"u{uid}@example.test",
                        "password": "senha-ficticia-de-teste", "area": area,
                        "csrf_token": token}, follow_redirects=False)


def test_porter_reaches_only_own_portaria(setup_app):
    app, _ = setup_app
    with TestClient(app) as client:
        response = login(client, 3, "porter")
        assert response.status_code == 303
        assert response.headers["location"] == "/portaria"
        page = client.get("/portaria")
        assert "PAINEL DA PORTARIA" in page.text
        assert "Condomínio A" in page.text
        assert "Condomínio B" not in page.text
        assert "/manage" not in page.text
        assert "/usuarios" not in page.text
        assert client.get("/dashboard", follow_redirects=False).headers["location"] == "/portaria"
        assert client.get("/manage").status_code == 403
        assert client.get("/condominios/1").status_code == 403
        assert client.get("/usuarios").status_code == 403
        assert client.post("/logout", data={"csrf_token": re.search(r'name="csrf_token" value="([^"]+)"', page.text).group(1)}, follow_redirects=False).status_code == 303
        assert client.get("/portaria").status_code == 401


@pytest.mark.parametrize("uid,area,location", [(1, "admin", "/dashboard"), (2, "admin", "/dashboard")])
def test_admin_profiles_keep_dashboard(setup_app, uid, area, location):
    app, _ = setup_app
    with TestClient(app) as client:
        response = login(client, uid, area)
        assert response.status_code == 303
        assert response.headers["location"] == location
        assert client.get("/dashboard").status_code == 200


@pytest.mark.parametrize("uid,area", [(1, "porter"), (2, "porter"), (3, "admin")])
def test_area_selector_cannot_change_role(setup_app, uid, area):
    app, _ = setup_app
    with TestClient(app) as client:
        response = login(client, uid, area)
        assert response.status_code == 200
        assert "Selecione a área correspondente" in response.text
        assert client.get("/portaria").status_code == 401
