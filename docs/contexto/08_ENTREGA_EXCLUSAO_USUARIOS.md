# Entrega: exclusão de usuários

Data: 14/12/2026. Branch: `feat/exclusao-usuarios`, criada a partir da `dev` local. A implementação foi solicitada explicitamente pelo responsável durante a conversa.

## Alterações

- `app/main.py`: autorização centralizada para exclusão, página de confirmação, POST com CSRF e confirmação explícita, proteção da própria conta e do último superadmin ativo, auditoria e exclusão transacional.
- `app/templates/users.html`: ação de exclusão apenas para contas que o usuário pode gerenciar e identificação da própria conta.
- `app/templates/delete_user.html`: confirmação com identificação da conta e aviso de exclusão definitiva, reutilizando os estilos existentes.
- `tests/test_user_deletion.py`: 19 casos de integração para permissões, isolamento, CSRF, confirmação, preservação de dados, auditoria, sessão, login, acesso anônimo e proteção da própria conta.
- Documentos de contexto atualizados com a funcionalidade e suas limitações.

## Regras adotadas

Admin pode excluir porteiros do seu condomínio. Superadmin pode excluir outras contas globalmente. Ninguém pode excluir a própria conta. A auditoria é preservada, e a remoção não exclui condomínios, casas, portarias ou links públicos.

A operação é uma exclusão definitiva. Desativação reversível não foi implementada nesta entrega. As permissões foram escolhidas para acompanhar a hierarquia atual do cadastro de usuários.

## Verificações realizadas

- Os quatro testes existentes em `test_core.py` e `test_config.py` passaram com Python 3.12, pytest 8.3.5 e SQLAlchemy 2.0.40, em ambiente separado e sem acesso ao banco operacional.
- Sintaxe Python e `git diff --check`: aprovados.
- Renderização Jinja das telas alteradas: ação por perfil e escape HTML conferidos.
- A tentativa de executar os novos testes de integração parou na coleta por ausência de FastAPI no ambiente disponível. A instalação pela rede falhou na resolução de `pypi.org`; o cache não forneceu todas as dependências compatíveis necessárias.
- O Python padrão 3.15 também apresentou incompatibilidade com SQLAlchemy 2.0.40. Os testes básicos foram então executados com Python 3.12, correspondente à versão do Dockerfile.

Os novos testes ainda precisam ser executados. Não houve teste em navegador, execução com MySQL nem validação da concorrência dos bloqueios de linha. Não considerar esta entrega totalmente validada.

## Limitações do ambiente e integração

O checkout original não permitiu criar a branch por bloqueio de escrita em `.git`. A implementação foi preparada no checkout separado `/tmp/condoroute-exclusao-usuarios`, com a branch própria. A documentação preliminar foi incorporada a essa branch.

O acesso ao Docker foi negado pelo ambiente. A conta Anthonny não foi consultada nem removida do banco operacional. Após integrar e iniciar a versão validada, a exclusão deve ser feita pela tela de usuários, conferindo e-mail, perfil e condomínio.

Para importar a branch no checkout original, sem realizar merge em `dev`:

```bash
git fetch /tmp/condoroute-exclusao-usuarios feat/exclusao-usuarios:feat/exclusao-usuarios
git switch feat/exclusao-usuarios
```

Confira as alterações locais antes de trocar de branch. No ambiente com Docker disponível, construa a imagem e execute os testes com SQLite isolado, montando a pasta de testes porque ela não faz parte da imagem atual:

```bash
docker compose build web
docker compose run --rm --no-deps -e DATABASE_URL=sqlite:// -v "$PWD/tests:/project/tests:ro" web python -m pytest -q
```

Depois das verificações e da revisão, integre por merge em `dev`, conforme o fluxo do projeto. Para atualizar a execução local após a integração:

```bash
docker compose up --build -d
```

Esse comando atualiza a aplicação sem exigir a remoção dos volumes. A exclusão de usuários não requer migração de esquema.
