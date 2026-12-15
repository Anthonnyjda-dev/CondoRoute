import json

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

PASSWORD = "senha-ficticia-de-teste"
# uid -> (role, condo_id)
USERS = {
    1: ("superadmin", None),
    2: ("admin", 1),
    3: ("porter", 1),
    4: ("admin", 2),
    5: ("porter", 2),
}


@pytest.fixture
def env(tmp_path, monkeypatch):
    from app import main
    from app.core import Base, Condo, Gate, House, User, hash_password

    engine = create_engine(
        f"sqlite:///{tmp_path / 'api.sqlite'}",
        connect_args={"check_same_thread": False},
    )
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)
    with sessions() as db:
        db.add_all([Condo(id=1, name="Condomínio A"), Condo(id=2, name="Condomínio B")])
        db.flush()
        for uid, (role, condo_id) in USERS.items():
            db.add(
                User(
                    id=uid,
                    name=f"Teste {uid}",
                    email=f"u{uid}@example.test",
                    password_hash=hash_password(PASSWORD),
                    role=role,
                    condo_id=condo_id,
                )
            )
        db.add_all(
            [
                House(id=1, condo_id=1, block="A", number="1", lat=-10.7, lng=-37.4),
                House(id=2, condo_id=2, block="B", number="2", lat=-10.8, lng=-37.5),
            ]
        )
        db.add_all(
            [
                Gate(id=1, condo_id=1, name="Portaria A", lat=-10.71, lng=-37.41),
                Gate(id=2, condo_id=2, name="Portaria B"),
            ]
        )
        db.commit()

    def db_override():
        with sessions() as db:
            yield db

    monkeypatch.setattr(main, "bootstrap", lambda: None)
    main.app.dependency_overrides[main.db_dep] = db_override
    yield main.app, sessions
    main.app.dependency_overrides.clear()
    engine.dispose()


class Api:
    """Cliente de teste que cuida do CSRF como o frontend faz."""

    def __init__(self, app):
        self.c = TestClient(app)
        self.csrf = self.c.get("/api/session").json()["csrf"]

    def login(self, uid, area=None):
        role = USERS[uid][0]
        area = area or ("porter" if role == "porter" else "admin")
        r = self.send(
            "post",
            "/api/login",
            {"email": f"u{uid}@example.test", "password": PASSWORD, "area": area},
        )
        if r.status_code == 200:
            self.csrf = r.json()["csrf"]
        return r

    def send(self, method, url, body=None, csrf=True):
        headers = {"X-CSRF-Token": self.csrf} if csrf else {}
        return self.c.request(method, url, json=body, headers=headers)

    def get(self, url):
        return self.c.get(url)


def client(app, uid=None):
    api = Api(app)
    if uid:
        assert api.login(uid).status_code == 200
    return api


# ---------------------------------------------------------------- sessao


def test_session_anonymous_has_csrf(env):
    app, _ = env
    data = Api(app).get("/api/session").json()
    assert data["user"] is None and data["csrf"]


def test_login_flow_and_logout(env):
    app, _ = env
    api = Api(app)
    r = api.login(2)
    assert r.status_code == 200
    assert r.json()["user"]["role"] == "admin"
    assert api.get("/api/session").json()["user"]["id"] == 2
    assert api.send("post", "/api/logout").status_code == 200
    assert api.get("/api/session").json()["user"] is None
    assert api.get("/api/dashboard").status_code == 401


def test_login_errors(env):
    app, _ = env
    api = Api(app)
    bad = api.send(
        "post", "/api/login", {"email": "u2@example.test", "password": "x" * 12}
    )
    assert bad.status_code == 401
    assert "inválidos" in bad.json()["detail"]
    assert api.login(3, "admin").status_code == 403
    assert api.login(2, "porter").status_code == 403
    assert api.login(1, "porter").status_code == 403
    assert api.get("/api/session").json()["user"] is None
    no_csrf = api.send(
        "post",
        "/api/login",
        {"email": "u2@example.test", "password": PASSWORD},
        csrf=False,
    )
    assert no_csrf.status_code == 403


def test_mutations_require_csrf_and_login(env):
    app, _ = env
    anon = Api(app)
    assert anon.send("post", "/api/condos", {"name": "Novo"}).status_code == 401
    api = client(app, 1)
    assert api.send("post", "/api/condos", {"name": "Novo"}, csrf=False).status_code == 403
    api.csrf = "invalido"
    assert api.send("post", "/api/condos", {"name": "Novo"}).status_code == 403


# ---------------------------------------------------------------- perfis


def test_porter_is_limited_to_portaria(env):
    app, _ = env
    api = client(app, 3)
    assert api.get("/api/dashboard").status_code == 403
    assert api.get("/api/condos").status_code == 403
    assert api.get("/api/condos/1").status_code == 403
    assert api.get("/api/users").status_code == 403
    data = api.get("/api/portaria").json()
    assert [c["name"] for c in data["condos"]] == ["Condomínio A"]
    assert [h["id"] for h in data["houses"]] == [1]
    assert [g["id"] for g in data["gates"]] == [1]
    assert api.send("post", "/api/gates", {"condo_id": 1, "name": "X"}).status_code == 403


def test_admin_cannot_touch_other_condo(env):
    app, _ = env
    api = client(app, 2)
    assert api.get("/api/condos/2").status_code == 404
    assert api.send("post", "/api/condos", {"name": "Condomínio C"}).status_code == 403
    body = {"condo_id": 2, "block": "Z", "number": "9", "lat": 0, "lng": 0}
    assert api.send("post", "/api/houses", body).status_code == 403
    assert api.send("put", "/api/houses/2", {**body}).status_code == 404
    rows = api.get("/api/dashboard").json()["condos"]
    assert [r["id"] for r in rows] == [1]


def test_superadmin_creates_condo_and_sees_all(env):
    app, _ = env
    api = client(app, 1)
    assert api.send("post", "/api/condos", {"name": "ab"}).status_code == 422
    created = api.send("post", "/api/condos", {"name": "Condomínio C"})
    assert created.status_code == 200
    assert len(api.get("/api/condos").json()["condos"]) == 3
    totals = api.get("/api/dashboard").json()["totals"]
    assert totals["condos"] == 3 and totals["houses"] == 2 and totals["gates"] == 2


# ----------------------------------------------------------- residencias


def test_house_validation_duplicates_and_route_reset(env):
    app, sessions = env
    api = client(app, 2)
    ok = api.send(
        "post",
        "/api/houses",
        {"condo_id": 1, "block": " b ", "number": "10", "lat": "-10.5", "lng": -37.4},
    )
    assert ok.status_code == 200
    assert ok.json()["block"] == "B"
    dup = api.send(
        "post",
        "/api/houses",
        {"condo_id": 1, "block": "B", "number": "10", "lat": 1, "lng": 1},
    )
    assert dup.status_code == 409
    assert api.send(
        "post",
        "/api/houses",
        {"condo_id": 1, "block": "C", "number": "1", "lat": 200, "lng": 0},
    ).status_code == 422
    assert api.send(
        "post",
        "/api/houses",
        {"condo_id": 1, "block": " ", "number": "1", "lat": 0, "lng": 0},
    ).status_code == 422

    from app.core import House

    with sessions() as db:
        db.get(House, 1).route_verified = True
        db.commit()
    same = api.send(
        "put", "/api/houses/1", {"block": "A", "number": "1", "lat": -10.7, "lng": -37.4}
    )
    assert same.json()["route_verified"] is True
    moved = api.send(
        "put", "/api/houses/1", {"block": "A", "number": "1", "lat": -10.6, "lng": -37.4}
    )
    assert moved.json()["route_verified"] is False


def test_gate_coordinates_must_come_together(env):
    app, _ = env
    api = client(app, 2)
    assert api.send(
        "post", "/api/gates", {"condo_id": 1, "name": "Sul", "lat": "-10.1"}
    ).status_code == 422
    ok = api.send(
        "post", "/api/gates", {"condo_id": 1, "name": "Sul", "lat": "", "lng": ""}
    )
    assert ok.status_code == 200 and ok.json()["lat"] is None


# ----------------------------------------------------------------- links


def test_link_lifecycle_and_public_page(env):
    app, _ = env
    porter = client(app, 3)
    created = porter.send("post", "/api/links", {"house_id": 1, "gate_id": 1})
    assert created.status_code == 200
    token = created.json()["token"]
    assert created.json()["public_url"].endswith(f"/r/{token}")
    assert porter.c.get(created.json()["qr_url"]).status_code == 200

    pub = Api(app).get(f"/api/public/{token}")
    assert pub.status_code == 200
    body = pub.json()
    assert body["house"]["block"] == "A" and body["gate"]["name"] == "Portaria A"
    assert set(body["urls"]) == {"google", "waze", "apple"}
    assert body["geometry"] is None

    link_id = porter.get("/api/portaria").json()["links"][0]["id"]
    assert porter.send("post", f"/api/links/{link_id}/revoke").status_code == 200
    assert Api(app).get(f"/api/public/{token}").status_code == 404
    assert porter.send("post", f"/api/links/{link_id}/reactivate").status_code == 200
    assert Api(app).get(f"/api/public/{token}").status_code == 200
    assert porter.send("post", f"/api/links/{link_id}/delete").status_code == 200
    assert Api(app).get(f"/api/public/{token}").status_code == 404
    assert porter.get("/api/portaria").json()["total"] == 0


def test_link_scope_and_gate_rules(env):
    app, _ = env
    porter = client(app, 3)
    assert porter.send("post", "/api/links", {"house_id": 2}).status_code == 404
    wrong_gate = porter.send("post", "/api/links", {"house_id": 1, "gate_id": 2})
    assert wrong_gate.status_code == 422
    other = client(app, 5).send("post", "/api/links", {"house_id": 2})
    other_id = client(app, 5).get("/api/portaria").json()["links"][0]["id"]
    assert other.status_code == 200
    assert porter.send("post", f"/api/links/{other_id}/revoke").status_code == 404
    assert porter.send("post", f"/api/links/{other_id}/delete").status_code == 404


def test_public_geometry_only_when_verified(env):
    app, sessions = env
    from app.core import Access, House

    with sessions() as db:
        db.add(Access(condo_id=1, house_id=1, token="tok-geo"))
        h = db.get(House, 1)
        h.route_geometry = json.dumps([[0, 0], [1, 1]])
        db.commit()
    assert Api(app).get("/api/public/tok-geo").json()["geometry"] is None
    with sessions() as db:
        db.get(House, 1).route_verified = True
        db.commit()
    assert Api(app).get("/api/public/tok-geo").json()["geometry"] == [[0, 0], [1, 1]]
    with sessions() as db:
        db.get(House, 1).route_geometry = "isto-nao-e-json"
        db.commit()
    assert Api(app).get("/api/public/tok-geo").json()["geometry"] is None


def test_public_unavailable_cases(env):
    app, sessions = env
    from app.core import Access, House

    assert Api(app).get("/api/public/nao-existe").status_code == 404
    with sessions() as db:
        db.add(Access(condo_id=1, house_id=1, token="tok-off"))
        db.commit()
    assert Api(app).get("/api/public/tok-off").status_code == 200
    with sessions() as db:
        db.get(House, 1).active = False
        db.commit()
    assert Api(app).get("/api/public/tok-off").status_code == 404


def test_portaria_pagination(env):
    app, sessions = env
    from app.core import Access

    with sessions() as db:
        db.add_all(
            Access(condo_id=1, house_id=1, token=f"t-{i}") for i in range(23)
        )
        db.commit()
    api = client(app, 3)
    first = api.get("/api/portaria").json()
    assert first["total"] == 23 and first["pages"] == 3 and len(first["links"]) == 10
    assert first["links"][0]["house_label"] == "Quadra A · Casa 1"
    assert len(api.get("/api/portaria?page=3").json()["links"]) == 3
    assert api.get("/api/portaria?page=99").json()["page"] == 3
    assert api.get("/api/portaria?page=0").json()["page"] == 1


# -------------------------------------------------------------- usuarios


def test_user_list_flags(env):
    app, _ = env
    data = client(app, 2).get("/api/users").json()
    by_id = {u["id"]: u for u in data["users"]}
    assert set(by_id) == {2, 3}
    assert by_id[3]["can_delete"] and by_id[3]["can_edit"]
    assert by_id[2]["is_self"] and not by_id[2]["can_delete"]
    superadmin = client(app, 1).get("/api/users").json()
    assert len(superadmin["users"]) == 5
    assert client(app, 3).get("/api/users").status_code == 403


def test_create_user_rules(env):
    app, _ = env
    admin = client(app, 2)
    base = {"condo_id": 1, "name": "Novo", "email": " NOVO@example.test ",
            "password": "uma-senha-longa-1", "role": "porter"}
    assert admin.send("post", "/api/users", {**base, "role": "admin"}).status_code == 403
    assert admin.send("post", "/api/users", {**base, "condo_id": 2}).status_code == 403
    assert admin.send("post", "/api/users", {**base, "password": "curta"}).status_code == 422
    created = admin.send("post", "/api/users", base)
    assert created.status_code == 200 and created.json()["email"] == "novo@example.test"
    assert admin.send("post", "/api/users", base).status_code == 409
    sup = client(app, 1)
    assert sup.send("post", "/api/users", {**base, "email": "adm@example.test",
                                           "role": "admin"}).status_code == 200
    assert sup.send("post", "/api/users", {**base, "email": "x@example.test",
                                           "role": "superadmin"}).status_code == 403


def test_edit_credentials(env):
    app, sessions = env
    from app.core import Audit, User, verify_password

    admin = client(app, 2)
    assert admin.send("put", "/api/users/5/credentials",
                      {"email": "z@example.test"}).status_code == 404
    assert admin.send("put", "/api/users/3/credentials",
                      {"email": "sem-arroba"}).status_code == 422
    assert admin.send("put", "/api/users/3/credentials",
                      {"email": "u2@example.test"}).status_code == 409
    assert admin.send("put", "/api/users/3/credentials",
                      {"email": "u3@example.test", "password": "curta"}).status_code == 422
    ok = admin.send("put", "/api/users/3/credentials",
                    {"email": "novo3@example.test", "password": "outra-senha-longa-9"})
    assert ok.status_code == 200
    with sessions() as db:
        u = db.get(User, 3)
        assert u.email == "novo3@example.test"
        assert verify_password("outra-senha-longa-9", u.password_hash)
        event = db.query(Audit).filter_by(action="user.credentials.update").one()
        assert event.detail == "id=3 fields=email,password"
        assert "outra-senha" not in event.detail


def test_delete_user_rules(env):
    app, sessions = env
    from app.core import Audit, User

    admin = client(app, 2)
    assert admin.send("post", "/api/users/3/delete", {}).status_code == 422
    assert admin.send("post", "/api/users/2/delete", {"confirm_delete": True}).status_code == 409
    assert admin.send("post", "/api/users/5/delete", {"confirm_delete": True}).status_code == 404
    assert admin.send("post", "/api/users/1/delete", {"confirm_delete": True}).status_code == 404
    assert admin.send("post", "/api/users/3/delete", {"confirm_delete": True}).status_code == 200
    with sessions() as db:
        assert db.get(User, 3) is None
        assert db.query(Audit).filter_by(action="user.delete").count() == 1
    # sessao do usuario excluido deixa de valer
    gone = Api(app)
    assert gone.login(5).status_code == 200
    client(app, 1).send("post", "/api/users/5/delete", {"confirm_delete": True})
    assert gone.get("/api/portaria").status_code == 401


def test_last_superadmin_is_protected(env):
    app, _ = env
    api = client(app, 1)
    assert api.send("post", "/api/users/1/delete", {"confirm_delete": True}).status_code == 409
