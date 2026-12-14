# Estado verificado

Fotografia de 14/12/2026, baseada em leitura estática do checkout `/home/anthonny/Documentos/CondoRoute`.

## Referência Git

Na conferência anterior à criação desta pasta, a branch era `main`, no commit `c21d0c3` (`atualizacao de identacao`), com árvore de trabalho limpa e um commit à frente da referência local `origin/main`. Não houve consulta ao GitHub para confirmar o estado remoto.

Na primeira leitura da conversa, o HEAD era `3e6a9e9`, havia seis arquivos modificados e `.idea/` e `banco.sql` não rastreados. Esses itens aparecem no commit posterior. Portanto, aquele diagnóstico de alterações não commitadas ficou desatualizado.

## Encontrado no código

- FastAPI, templates Jinja, CSS próprio e configuração MySQL por Compose.
- Modelos de condomínios, usuários, portarias, residências, links e auditoria.
- Login/logout, sessão, PBKDF2, CSRF, papéis e verificações de escopo por condomínio.
- Cadastro de condomínios, portarias, residências e usuários; edição de residências.
- Emissão de QR Code e revogação, reativação e exclusão de links.
- Página pública com informações do destino, Leaflet e links para aplicativos de mapas.
- Leitura de geometria para a página pública condicionada a `route_verified` e ao formato esperado.
- Remoção da marcação de percurso verificado quando a edição altera as coordenadas da residência.
- Bootstrap da conta administrativa a partir do ambiente, sem criação automática de condomínios e residências de exemplo.

Esses achados descrevem mecanismos presentes; não constituem auditoria completa de segurança ou validação em execução.

## Divergências em relação ao contexto fornecido inicialmente

| Contexto inicial | Checkout inspecionado |
| --- | --- |
| Cadastro manual e marcação de percursos verificados | Os campos existem, mas não foi encontrado fluxo de formulário/rota para cadastrar ou verificar percursos. |
| Edição e ativação/desativação em parte da administração | Há edição de residências e controle de links. Não foram encontradas rotas de edição ou ativação/desativação de condomínios, portarias e usuários, nem de ativação/desativação de residências. |
| Cobertura de autenticação, permissões, isolamento, links, rotas e inicialização | Há quatro testes, descritos abaixo; a cobertura ampla mencionada não está presente. |
| `create_all` e ajuste pontual para esquemas antigos | Foi encontrado `create_all`, sem o ajuste de esquema citado no código de inicialização. |

## Testes e execução

Foram encontrados `test_password`, `test_coords` e `test_maps` em [test_core.py](../../tests/test_core.py), e `test_mysql_config_single_source` em [test_config.py](../../tests/test_config.py).

Não foram executados testes da aplicação nesta tarefa documental. Não foram iniciados serviços, consultado o banco ou validados os fluxos em navegador. Não há resultado de aprovação dos testes registrado nesta fotografia.

Reconfira este documento antes de usá-lo para planejar implementação: o checkout pode evoluir depois desta data.
