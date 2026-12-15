"""Cria os usuarios de TESTE usados pelo preenchimento automatico do login.

Uso (apenas desenvolvimento, com o mesmo banco do backend):

    python scripts/seed_dev_users.py

As credenciais sao lidas de ``frontend/.env.development.local`` (nao versionado),
as mesmas que o frontend usa em ``npm run dev``. Nada e gravado no repositorio.
O script se recusa a rodar com ``APP_ENV=production``.
"""

import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

ENV_FILE = ROOT / "frontend" / ".env.development.local"


def read_env(path: Path) -> dict[str, str]:
    values = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, _, value = line.partition("=")
            values[key.strip()] = value.strip()
    return values


def main() -> int:
    if os.getenv("APP_ENV") == "production":
        print("Recusado: este script e somente para desenvolvimento.")
        return 1
    if not ENV_FILE.exists():
        print(f"Crie {ENV_FILE} a partir de frontend/.env.development.example.")
        return 1

    from app.core import Condo, SessionLocal, User, bootstrap, hash_password

    env = read_env(ENV_FILE)
    wanted = [
        ("VITE_DEV_ADMIN", "Administrador de Teste", "superadmin"),
        ("VITE_DEV_PORTER", "Porteiro de Teste", "porter"),
    ]
    bootstrap()  # garante as tabelas
    with SessionLocal() as db:
        condo = db.query(Condo).order_by(Condo.id).first()
        if condo is None:
            condo = Condo(name="Condomínio de Teste")
            db.add(condo)
            db.flush()
        for prefix, name, role in wanted:
            email = env.get(f"{prefix}_EMAIL", "").strip().lower()
            password = env.get(f"{prefix}_PASSWORD", "")
            if not email or len(password) < 12:
                print(f"{prefix}: e-mail ausente ou senha com menos de 12 caracteres; ignorado.")
                continue
            user = db.query(User).filter_by(email=email).first()
            if user is None:
                user = User(email=email, name=name, role=role)
                db.add(user)
            user.role = role
            user.condo_id = None if role == "superadmin" else condo.id
            user.password_hash = hash_password(password)
            user.active = True
            print(f"OK: {role} {email}")
        db.commit()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
