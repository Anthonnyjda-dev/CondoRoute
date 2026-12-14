# Stack e arquitetura

Base consultada em 14/12/2026: checkout local no commit `c21d0c3`. As versões abaixo são as declaradas nos arquivos, não uma comprovação dos pacotes instalados no computador.

| Camada | Tecnologia declarada | Papel |
| --- | --- | --- |
| Backend | Python, FastAPI 0.115.12, Uvicorn 0.34.2 | Rotas HTTP e execução da aplicação |
| Páginas | Jinja2 3.1.6, HTML, CSS e JavaScript | Interface administrativa e página do entregador |
| Persistência | SQLAlchemy 2.0.40, PyMySQL 1.1.1 | Modelos e acesso ao banco |
| Banco em Docker | MySQL 8.4 | Persistência em volume do Compose |
| Banco alternativo | SQLite | Fallback de configuração para execução local |
| Autenticação | Sessão Starlette, itsdangerous, PBKDF2-HMAC-SHA256 | Sessões e verificação de senhas |
| QR Code | qrcode com Pillow, versão declarada 8.1 | Geração de imagem PNG para o link público |
| Mapa | Leaflet 1.9.4, tiles OpenStreetMap, Geolocation API | Exibição do destino, geometria opcional e localização do navegador |
| Testes | pytest 8.3.5; httpx 0.28.1 também declarado | Ferramentas disponíveis nas dependências |
| Execução | Dockerfile, Docker Compose, scripts Linux/Windows | Preparação do ambiente e inicialização |

Consulte [requirements.txt](../../requirements.txt) para a lista completa de dependências e [compose.yaml](../../compose.yaml) para os serviços.

## Organização do código

- [app/core.py](../../app/core.py): modelos, hashing de senhas, coordenadas, URLs de mapas e bootstrap.
- [app/db_settings.py](../../app/db_settings.py): construção da URL de conexão.
- [app/main.py](../../app/main.py): aplicação, sessões, CSRF, autorização, cadastros e links públicos.
- [app/templates](../../app/templates/): páginas Jinja, incluindo painel, portaria e destino público.
- [app/static](../../app/static/): estilos da interface.
- [scripts/setup_env.py](../../scripts/setup_env.py): criação inicial do arquivo de ambiente.
- [tests](../../tests/): testes presentes no checkout.

## Modelo de dados

`Condo` representa o condomínio; `User`, o usuário com papel e vínculo; `Gate`, a portaria; `House`, a residência; `Access`, o link público; e `Audit`, o evento de auditoria. A identidade da residência é única por condomínio, quadra e número.

Residências possuem coordenadas, referência, `route_geometry`, `route_verified` e estado ativo. A existência desses campos não implica que haja uma interface para administrá-los integralmente.

## Fluxo principal

A equipe autenticada cadastra o destino. A emissão de um link associa residência, condomínio e portaria opcional a um token aleatório. O QR Code aponta para `/r/{token}` usando `PUBLIC_BASE_URL`. A página pública verifica a disponibilidade do link e do destino, apresenta o mapa e fornece atalhos para Google Maps, Waze e Apple Mapas.

## Configuração e limites

`build_database_url()` prioriza `DATABASE_URL`, depois a configuração MySQL e, na ausência delas, SQLite. O Compose fornece a configuração MySQL e publica a aplicação em `127.0.0.1:8000`.

O bootstrap usa `SQLAlchemy.create_all`. Não há migrações Alembic no checkout inspecionado. Para acesso externo pelo celular, ainda é necessário definir a implantação e configurar um endereço acessível em `PUBLIC_BASE_URL`; o `localhost` de um celular aponta para o próprio aparelho.

Os procedimentos de execução permanecem nos guias de [Linux](../02_GUIA_LINUX.md) e [Windows](../01_GUIA_WINDOWS_CMD.md).
