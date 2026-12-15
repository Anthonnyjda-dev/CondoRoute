# Decisões e restrições

Registro inicial: 14/12/2026. As diretrizes abaixo vêm das instruções do responsável e da documentação existente. As razões descrevem sua finalidade; não pressupõem uma avaliação histórica de alternativas que não foi registrada.

| Decisão ou diretriz | Razão e consequência |
| --- | --- |
| Manter contexto em Markdown junto ao projeto | Facilitar a retomada entre sessões e permitir versionamento com o código. A organização em `docs/contexto/` foi adotada nesta tarefa. |
| Oferecer cadastro e consulta pela web | Permitir que a equipe use o produto sem depender do terminal. |
| Usar a base atual em FastAPI, Jinja, SQLAlchemy e MySQL como referência de implementação | A stack futura do front-end será discutida pela equipe; ainda não há decisão confirmada de migrar para React ou outro framework. |
| Preservar isolamento por condomínio no backend | Impedir que usuários operem sobre dados de outro condomínio; filtros visuais não bastam. |
| Preservar papéis, sessões, PBKDF2 e CSRF | Manter os controles de autenticação e autorização dos fluxos existentes. |
| Compartilhar destinos por tokens aleatórios revogáveis | Permitir acesso público ao destino e retirada desse acesso pela equipe autorizada. |
| Iniciar sem condomínios ou residências fictícias | Os registros operacionais devem ser cadastrados a partir de informações reais. A conta inicial utiliza `ADMIN_EMAIL` e `ADMIN_PASSWORD`. |
| Não exigir dados pessoais dos moradores no MVP | O destino deve ser identificado pelos dados da residência e de acesso, conforme o prompt mestre. |
| Tratar o Zilda como possibilidade de piloto | Dados e acesso precisam de confirmação; não cadastrar automaticamente a coordenada informada. |
| Exibir geometria pública apenas quando marcada como verificada | Evitar apresentar um percurso não confirmado como orientação validada. Ainda falta o fluxo de cadastro e verificação no checkout inspecionado. |
| Preservar a identidade visual | Manter continuidade com as referências aprovadas, consultando `referencias_visuais/` antes de mudanças de interface. |
| Preservar volumes, dados e segredos | Não apagar o volume MySQL, expor `.env` ou publicar credenciais. |
| Relatar apenas verificações efetivamente executadas | Leitura de código não prova que os testes passam nem que o sistema está pronto para produção. |

## Identidade visual de referência

O prompt mestre define verde-petróleo `#063E39`, verde de ação `#087E65`, verde brilhante `#0EAC82`, branco, cinza-claro `#F3F6F8`, texto `#142B3C` e bordas `#CBD9E2`. Prevê tipografia Inter, cartões claros e sidebar escura; no celular, mapa em destaque e botões grandes.

As imagens ficam em [referencias_visuais](../../referencias_visuais/). Este registro reproduz a diretriz visual; não representa uma auditoria visual da interface.

## Diretrizes adicionais — 14/12/2026

Origem: solicitação do responsável nesta conversa. Status: requisitos para trabalho futuro, ainda não implementados.

- Criar uma experiência de front-end adequada aos três perfis: superadmin, admin e porteiro.
- Preservar a identidade visual, buscando uma interface mais intuitiva e menos genérica. A revisão aprofundada de UX/UI ficará para uma etapa posterior.
- Adicionar redefinição de senha ao perfil superadmin.
- Disponibilizar exclusão de usuários para admin e superadmin, respeitando o escopo por condomínio. A implementação foi solicitada e preparada na branch `feat/exclusao-usuarios`; regras e limites constam em `07_MELHORIAS_FRONTEND_E_PERFIS.md` e `08_ENTREGA_EXCLUSAO_USUARIOS.md`.
- Investigar e melhorar a consulta dos usuários existentes pelo MySQL Workbench; a tabela `users` não está visível para o responsável nessa ferramenta.
- Deixar a escolha da stack do front-end para a reunião com os colaboradores, prevista para 15/12/2026.

A restrição do porteiro a Portaria e QR Code será discutida na reunião. O superadmin terá gestão global pela equipe. Os detalhes e pontos abertos estão em [Melhorias de front-end e perfis](07_MELHORIAS_FRONTEND_E_PERFIS.md).

## Painel do admin por condomínio — 15/12/2026

Decisão confirmada pelo responsável: o perfil `admin` representa o síndico e cada conta admin fica vinculada a um condomínio. Esse usuário terá uma tela própria de gerenciamento, com a visão e as funções administrativas que hoje existem para o condomínio ao qual pertence, incluindo o cadastro de lotes/residências. A tela e o backend devem limitar leituras e alterações a esse condomínio. O superadmin continua com gestão global; o porteiro permanece na operação de Portaria e QR Code.

Esta é uma decisão de produto e interface a implementar em uma branch própria. O vínculo `User.condo_id` e parte da filtragem já existem no código; a tela específica do síndico ainda não foi implementada. O significado exato de “lote” frente ao modelo `House` continua em aberto.

## Fluxo de branches — 14/12/2026

Decisão confirmada pelo responsável: `dev` será a branch de integração durante o desenvolvimento, até o projeto estar pronto para lançamento. Cada implementação deverá começar em uma branch separada, criada a partir de `dev`, e depois ser integrada por merge em `dev`.

Não desenvolver implementações diretamente em `dev`. A política de lançamento e a relação final com `main` ainda não foram definidas; estar integrado em `dev` não significa estar pronto para produção. Consulte o procedimento em [Continuidade do trabalho](06_CONTINUIDADE.md).

## Como registrar uma nova decisão

Acrescente data, status, decisão, motivo, impacto e origem da confirmação. Se uma decisão substituir outra, registre a substituição. Sugestões do assistente permanecem propostas até serem aceitas ou fazerem parte de uma tarefa autorizada.
