"""Camada JSON consumida pelo frontend React.

Reaproveita as mesmas regras de autorizacao, validacao e auditoria das rotas
HTML (``app.main``). Nenhuma regra de negocio e alterada: apenas muda o
formato de entrada (JSON) e de saida (JSON, sem redirecionamentos).

Convencoes:
- Mutacoes exigem o cabecalho ``X-CSRF-Token`` (obtido em ``GET /api/session``).
- Erros usam ``HTTPException`` com os mesmos codigos das rotas HTML.
"""

import json
import os
import secrets

from fastapi import APIRouter, Depends, Header, HTTPException, Request
from pydantic import BaseModel
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .core import (
    Access,
    Audit,
    Condo,
    Gate,
    House,
    User,
    hash_password,
    map_url,
    validate_coords,
    verify_password,
)
from .main import (
    allowed,
    audit,
    can_delete_user,
    can_edit_user,
    check_csrf,
    csrf,
    current_user,
    db_dep,
    require,
    user_to_delete,
    user_to_edit,
    visible,
)

router = APIRouter(prefix="/api")

Coord = str | float | int | None


def _coord(value: Coord) -> str:
    return "" if value is None else str(value)


def _user_json(u: User) -> dict:
    return {
        "id": u.id,
        "name": u.name,
        "email": u.email,
        "role": u.role,
        "condo_id": u.condo_id,
    }


def guard(request: Request, db: Session, token: str | None) -> User:
    """Mesma ordem das rotas HTML: autentica e depois confere o CSRF."""
    u = require(request, db)
    check_csrf(request, token or "")
    return u


def _visible_condos(db: Session, u: User) -> list[Condo]:
    if u.role == "superadmin":
        return db.query(Condo).order_by(Condo.name).all()
    return db.query(Condo).filter_by(id=u.condo_id).all()


def _require_admin(u: User, status: int = 403) -> None:
    if u.role not in ("superadmin", "admin"):
        raise HTTPException(status)


# --------------------------------------------------------------- sessao


@router.get("/session")
def session_info(request: Request, db: Session = Depends(db_dep)):
    u = current_user(request, db)
    return {"user": _user_json(u) if u else None, "csrf": csrf(request)}


class LoginIn(BaseModel):
    email: str
    password: str
    area: str = "admin"


@router.post("/login")
def login(
    body: LoginIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    check_csrf(request, x_csrf_token or "")
    u = db.query(User).filter_by(email=body.email.strip().lower(), active=True).first()
    if not u or not verify_password(body.password, u.password_hash):
        raise HTTPException(401, "E-mail ou senha inválidos.")
    if body.area not in ("admin", "porter") or (u.role == "porter") != (
        body.area == "porter"
    ):
        raise HTTPException(403, "Selecione a área correspondente à sua conta.")
    request.session.clear()
    request.session["uid"] = u.id
    return {"user": _user_json(u), "csrf": csrf(request)}


@router.post("/logout")
def logout(request: Request, x_csrf_token: str | None = Header(None)):
    check_csrf(request, x_csrf_token or "")
    request.session.clear()
    return {"ok": True, "csrf": csrf(request)}


# ------------------------------------------------------------ dashboard


def _counts(db: Session, u: User) -> tuple[dict, dict]:
    houses: dict[int, int] = {}
    for h in visible(db, u, House).all():
        houses[h.condo_id] = houses.get(h.condo_id, 0) + 1
    gates: dict[int, int] = {}
    for g in visible(db, u, Gate).all():
        gates[g.condo_id] = gates.get(g.condo_id, 0) + 1
    return houses, gates


def _condo_rows(db: Session, u: User) -> list[dict]:
    houses, gates = _counts(db, u)
    return [
        {
            "id": c.id,
            "name": c.name,
            "houses": houses.get(c.id, 0),
            "gates": gates.get(c.id, 0),
        }
        for c in _visible_condos(db, u)
    ]


@router.get("/dashboard")
def dashboard(request: Request, db: Session = Depends(db_dep)):
    u = require(request, db)
    if u.role == "porter":
        raise HTTPException(403)
    rows = _condo_rows(db, u)
    links = visible(db, u, Access).order_by(Access.id.desc()).limit(6).all()
    return {
        "condos": rows,
        "totals": {
            "condos": len(rows),
            "houses": sum(r["houses"] for r in rows),
            "gates": sum(r["gates"] for r in rows),
            "recent_links": len(links),
        },
    }


# ---------------------------------------------------------- condominios


@router.get("/condos")
def list_condos(request: Request, db: Session = Depends(db_dep)):
    u = require(request, db)
    _require_admin(u)
    return {"condos": _condo_rows(db, u)}


class CondoIn(BaseModel):
    name: str


@router.post("/condos")
def add_condo(
    body: CondoIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    if u.role != "superadmin":
        raise HTTPException(403)
    name = body.name.strip()
    if len(name) < 3 or len(name) > 150:
        raise HTTPException(422, "Nome deve conter entre 3 e 150 caracteres")
    c = Condo(name=name)
    db.add(c)
    db.flush()
    audit(db, u, "condominium.create", name, c.id)
    db.commit()
    return {"id": c.id, "name": c.name}


def _house_json(h: House) -> dict:
    return {
        "id": h.id,
        "condo_id": h.condo_id,
        "block": h.block,
        "number": h.number,
        "lat": h.lat,
        "lng": h.lng,
        "reference": h.reference,
        "route_verified": h.route_verified,
    }


def _gate_json(g: Gate) -> dict:
    return {"id": g.id, "condo_id": g.condo_id, "name": g.name, "lat": g.lat, "lng": g.lng}


@router.get("/condos/{cid}")
def condo_detail(cid: int, request: Request, db: Session = Depends(db_dep)):
    u = require(request, db)
    _require_admin(u)
    c = db.get(Condo, cid)
    if not c or not allowed(u, cid):
        raise HTTPException(404, "Condomínio não encontrado")
    houses = (
        visible(db, u, House)
        .filter(House.condo_id == cid)
        .order_by(House.block, House.number)
        .all()
    )
    gates = visible(db, u, Gate).filter(Gate.condo_id == cid).order_by(Gate.name).all()
    return {
        "condo": {"id": c.id, "name": c.name},
        "houses": [_house_json(h) for h in houses],
        "gates": [_gate_json(g) for g in gates],
    }


class GateIn(BaseModel):
    condo_id: int
    name: str
    lat: Coord = None
    lng: Coord = None


@router.post("/gates")
def add_gate(
    body: GateIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    if (
        u.role not in ("superadmin", "admin")
        or not allowed(u, body.condo_id)
        or not db.get(Condo, body.condo_id)
    ):
        raise HTTPException(403)
    name = body.name.strip()
    if not name:
        raise HTTPException(422, "Informe o nome da portaria")
    lat, lng = _coord(body.lat).strip(), _coord(body.lng).strip()
    if bool(lat) != bool(lng):
        raise HTTPException(422, "Preencha latitude e longitude da portaria juntas")
    try:
        coords = validate_coords(lat, lng) if lat else (None, None)
    except ValueError as e:
        raise HTTPException(422, str(e))
    g = Gate(condo_id=body.condo_id, name=name[:100], lat=coords[0], lng=coords[1])
    db.add(g)
    audit(db, u, "gate.create", name, body.condo_id)
    db.commit()
    return _gate_json(g)


class HouseIn(BaseModel):
    condo_id: int
    block: str
    number: str
    lat: Coord
    lng: Coord
    reference: str = ""


@router.post("/houses")
def add_house(
    body: HouseIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    if (
        u.role not in ("superadmin", "admin")
        or not allowed(u, body.condo_id)
        or not db.get(Condo, body.condo_id)
    ):
        raise HTTPException(403)
    try:
        a, b = validate_coords(_coord(body.lat), _coord(body.lng))
    except ValueError as e:
        raise HTTPException(422, str(e))
    block = body.block.strip().upper()
    number = body.number.strip().upper()
    if not block or not number:
        raise HTTPException(422, "Informe quadra e número")
    h = House(
        condo_id=body.condo_id,
        block=block[:30],
        number=number[:30],
        lat=a,
        lng=b,
        reference=body.reference.strip()[:255],
    )
    db.add(h)
    audit(db, u, "house.create", f"{block}/{number}", body.condo_id)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "Esta quadra e residência já estão cadastradas")
    return _house_json(h)


class HouseUpdateIn(BaseModel):
    block: str
    number: str
    lat: Coord
    lng: Coord
    reference: str = ""


@router.put("/houses/{hid}")
def update_house(
    hid: int,
    body: HouseUpdateIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    h = db.get(House, hid)
    if not h or not allowed(u, h.condo_id) or u.role not in ("superadmin", "admin"):
        raise HTTPException(404)
    try:
        a, b = validate_coords(_coord(body.lat), _coord(body.lng))
    except ValueError as e:
        raise HTTPException(422, str(e))
    if not body.block.strip() or not body.number.strip():
        raise HTTPException(422, "Quadra e casa obrigatórias")
    # A validacao da rota e zerada porque o destino pode ter mudado.
    if h.lat != a or h.lng != b:
        h.route_verified = False
    h.block = body.block.strip().upper()[:30]
    h.number = body.number.strip().upper()[:30]
    h.lat = a
    h.lng = b
    h.reference = body.reference.strip()[:255]
    audit(db, u, "house.update", f"{hid}", h.condo_id)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "Quadra e número duplicados")
    return _house_json(h)


# ------------------------------------------------------------- usuarios


@router.get("/users")
def list_users(request: Request, db: Session = Depends(db_dep)):
    u = require(request, db)
    _require_admin(u)
    condos = _visible_condos(db, u)
    names = {c.id: c.name for c in db.query(Condo).all()}
    users = (
        db.query(User).order_by(User.name).all()
        if u.role == "superadmin"
        else db.query(User).filter_by(condo_id=u.condo_id).all()
    )
    return {
        "condos": [{"id": c.id, "name": c.name} for c in condos],
        "users": [
            {
                **_user_json(m),
                "condo_name": names.get(m.condo_id) if m.condo_id else None,
                "is_self": m.id == u.id,
                "can_edit": can_edit_user(u, m),
                "can_delete": can_delete_user(u, m),
            }
            for m in users
        ],
    }


class UserIn(BaseModel):
    condo_id: int
    name: str
    email: str
    password: str
    role: str


@router.post("/users")
def add_user(
    body: UserIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    if not allowed(u, body.condo_id) or u.role not in ("superadmin", "admin"):
        raise HTTPException(403)
    if body.role not in ("admin", "porter") or (
        u.role == "admin" and body.role != "porter"
    ):
        raise HTTPException(403)
    if len(body.password) < 12:
        raise HTTPException(422, "Senha deve ter 12 caracteres ou mais")
    if not db.get(Condo, body.condo_id):
        raise HTTPException(422, "Condomínio inválido")
    member = User(
        condo_id=body.condo_id,
        name=body.name.strip()[:120],
        email=body.email.strip().lower()[:180],
        password_hash=hash_password(body.password),
        role=body.role,
    )
    db.add(member)
    audit(db, u, "user.create", body.email, body.condo_id)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "E-mail já cadastrado")
    return _user_json(member)


class CredentialsIn(BaseModel):
    email: str
    password: str = ""


@router.put("/users/{user_id}/credentials")
def update_credentials(
    user_id: int,
    body: CredentialsIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    actor = guard(request, db, x_csrf_token)
    target = user_to_edit(db, actor, user_id)
    email = body.email.strip().lower()
    if not email or len(email) > 180 or "@" not in email:
        raise HTTPException(422, "Informe um e-mail válido de até 180 caracteres")
    if body.password and len(body.password) < 12:
        raise HTTPException(422, "A nova senha deve ter pelo menos 12 caracteres")
    changed = []
    if email != target.email:
        target.email = email
        changed.append("email")
    if body.password:
        target.password_hash = hash_password(body.password)
        changed.append("password")
    if changed:
        db.add(
            Audit(
                condo_id=target.condo_id,
                user_id=actor.id,
                action="user.credentials.update",
                detail=f"id={target.id} fields={','.join(changed)}",
            )
        )
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            raise HTTPException(409, "E-mail já cadastrado")
    return _user_json(target)


@router.get("/users/{user_id}")
def get_user(user_id: int, request: Request, db: Session = Depends(db_dep)):
    """Dados da conta para as telas de edicao e confirmacao de exclusao."""
    actor = require(request, db)
    _require_admin(actor)
    target = db.get(User, user_id)
    if not target or not (can_edit_user(actor, target) or can_delete_user(actor, target)):
        raise HTTPException(404, "Usuário não encontrado")
    condo = db.get(Condo, target.condo_id) if target.condo_id else None
    return {**_user_json(target), "condo_name": condo.name if condo else None}


class DeleteIn(BaseModel):
    confirm_delete: bool = False


@router.post("/users/{user_id}/delete")
def delete_user(
    user_id: int,
    body: DeleteIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    actor = guard(request, db, x_csrf_token)
    if not body.confirm_delete:
        raise HTTPException(422, "Confirme a exclusão do usuário")
    # Serializa exclusoes globais para nao deixar a instalacao sem superadmin.
    admins = []
    if actor.role == "superadmin":
        admins = (
            db.query(User)
            .filter_by(role="superadmin", active=True)
            .order_by(User.id)
            .populate_existing()
            .with_for_update()
            .all()
        )
        if actor.id not in {admin.id for admin in admins}:
            raise HTTPException(401, "Faça login")
    target = user_to_delete(db, actor, user_id)
    if target.role == "superadmin" and target.active and len(admins) <= 1:
        raise HTTPException(409, "O último superadmin ativo não pode ser excluído")
    db.add(
        Audit(
            condo_id=target.condo_id,
            user_id=actor.id,
            action="user.delete",
            detail=f"id={target.id} role={target.role}",
        )
    )
    db.delete(target)
    db.commit()
    return {"ok": True}


# -------------------------------------------------------------- portaria


def _public_base() -> str:
    return os.getenv("PUBLIC_BASE_URL", "http://localhost:8000").rstrip("/")


@router.get("/portaria")
def portaria(request: Request, page: int = 1, db: Session = Depends(db_dep)):
    u = require(request, db)
    condos = _visible_condos(db, u)
    houses_all = visible(db, u, House).order_by(House.block, House.number).all()
    houses = [h for h in houses_all if h.active]
    gates = visible(db, u, Gate).all()
    q = visible(db, u, Access)
    total = q.count()
    pages = max(1, (total + 9) // 10)
    p = min(max(1, page), pages)
    links = q.order_by(Access.id.desc()).offset((p - 1) * 10).limit(10).all()
    labels = {h.id: f"Quadra {h.block} · Casa {h.number}" for h in houses_all}
    return {
        "condos": [{"id": c.id, "name": c.name} for c in condos],
        "houses": [
            {"id": h.id, "condo_id": h.condo_id, "block": h.block, "number": h.number}
            for h in houses
        ],
        "gates": [{"id": g.id, "condo_id": g.condo_id, "name": g.name} for g in gates],
        "links": [
            {
                "id": a.id,
                "house_id": a.house_id,
                "house_label": labels.get(a.house_id, f"Casa #{a.house_id}"),
                "created_at": a.created_at.isoformat() if a.created_at else None,
                "active": a.active,
            }
            for a in links
        ],
        "page": p,
        "pages": pages,
        "total": total,
        "public_url": _public_base(),
    }


class LinkIn(BaseModel):
    house_id: int
    gate_id: int | None = None


@router.post("/links")
def create_link(
    body: LinkIn,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    h = db.get(House, body.house_id)
    if not h or not h.active or not allowed(u, h.condo_id):
        raise HTTPException(404, "Residência indisponível")
    gid = body.gate_id or None
    if gid:
        g = db.get(Gate, gid)
        if not g or g.condo_id != h.condo_id:
            raise HTTPException(422, "Portaria não pertence ao mesmo condomínio")
    a = Access(
        condo_id=h.condo_id, house_id=h.id, gate_id=gid, token=secrets.token_urlsafe(32)
    )
    db.add(a)
    audit(db, u, "link.create", f"house={h.id}", h.condo_id)
    db.commit()
    return {
        "id": a.id,
        "token": a.token,
        "qr_url": f"/qr/{a.token}.png",
        "public_url": f"{_public_base()}/r/{a.token}",
    }


def _link_for(db: Session, u: User, aid: int) -> Access:
    a = db.get(Access, aid)
    if not a or not allowed(u, a.condo_id):
        raise HTTPException(404)
    return a


@router.post("/links/{aid}/revoke")
def revoke(
    aid: int,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    a = _link_for(db, u, aid)
    a.active = False
    audit(db, u, "link.revoke", str(a.id), a.condo_id)
    db.commit()
    return {"ok": True}


@router.post("/links/{aid}/reactivate")
def reactivate(
    aid: int,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    access = _link_for(db, u, aid)
    house = db.get(House, access.house_id)
    if not house or not house.active:
        raise HTTPException(409, "A residência precisa estar ativa")
    access.active = True
    audit(db, u, "link.reactivate", str(aid), access.condo_id)
    db.commit()
    return {"ok": True}


@router.post("/links/{aid}/delete")
def delete_link(
    aid: int,
    request: Request,
    db: Session = Depends(db_dep),
    x_csrf_token: str | None = Header(None),
):
    u = guard(request, db, x_csrf_token)
    access = _link_for(db, u, aid)
    # O registro de auditoria e mantido; apenas o token e removido.
    audit(db, u, "link.delete", f"id={aid} house={access.house_id}", access.condo_id)
    db.delete(access)
    db.commit()
    return {"ok": True}


# ---------------------------------------------------------- pagina publica


@router.get("/public/{token}")
def public_route(token: str, db: Session = Depends(db_dep)):
    a = db.query(Access).filter_by(token=token, active=True).first()
    if not a:
        raise HTTPException(404, "unavailable")
    h = db.get(House, a.house_id)
    c = db.get(Condo, a.condo_id)
    g = db.get(Gate, a.gate_id) if a.gate_id else None
    if not h or not h.active or not c or not c.active:
        raise HTTPException(404, "unavailable")
    origin = (g.lat, g.lng) if g and g.lat is not None and g.lng is not None else None
    urls = {p: map_url(p, h.lat, h.lng, origin) for p in ("google", "waze", "apple")}
    geometry = None
    if h.route_verified and h.route_geometry:
        try:
            candidate = json.loads(h.route_geometry)
            if (
                isinstance(candidate, list)
                and len(candidate) >= 2
                and all(isinstance(x, list) and len(x) == 2 for x in candidate)
            ):
                geometry = candidate
        except (ValueError, TypeError):
            pass
    return {
        "condo": {"name": c.name},
        "house": {
            "block": h.block,
            "number": h.number,
            "lat": h.lat,
            "lng": h.lng,
            "reference": h.reference,
        },
        "gate": (
            {"name": g.name, "lat": g.lat, "lng": g.lng} if g else None
        ),
        "urls": urls,
        "geometry": geometry,
    }
