# Continuidade do trabalho

## Ao iniciar uma sessão

1. Leia o [README principal](../../README.md), o [índice da documentação](../README.md), o [prompt mestre](../04_PROMPT_MESTRE_CONDOROUTE.md) e o [índice desta pasta](README.md).
2. Confira branch, commit, alterações locais e instruções aplicáveis do repositório. Preserve trabalho preexistente.
3. Leia os arquivos relevantes para a tarefa. Se afetar instalação ou execução, consulte os guias Linux e Windows; se afetar interface, consulte `referencias_visuais/`.
4. Informe divergências entre a memória e o checkout antes de concluir algo sobre a implementação.
5. Execute a tarefa autorizada. Para análise ou planejamento, evite alterações desnecessárias.

## Fluxo de desenvolvimento em branches

Diretriz confirmada em 14/12/2026:

1. Usar `dev` como base de integração até o projeto estar pronto para lançamento.
2. Antes de cada implementação, conferir e atualizar a base `dev`, preservando alterações locais existentes.
3. Criar uma branch separada a partir dessa base e realizar nela a implementação. Não implementar diretamente em `dev`.
4. Executar as verificações pertinentes e revisar as alterações antes da integração.
5. Integrar a implementação por merge em `dev`.

Como convenção sugerida, usar nomes descritivos sem acentos, como `feat/painel-porteiro` ou `fix/validacao-login`. A estratégia de merge, o uso obrigatório de pull requests e o fluxo de lançamento para `main` ainda não foram definidos.

## Cuidados permanentes

- Preserve o isolamento entre condomínios, os papéis, a proteção CSRF e a revogação de links.
- Não cadastre dados fictícios como reais nem insira automaticamente dados do possível piloto.
- Não trate uma coordenada como rota, nem pontos salvos como prova de validação em campo.
- Preserve a identidade visual existente.
- Não exponha `.env`, senhas, tokens ou backups; não apague volumes ou dados.
- Não execute `docker compose down -v` em instalações com dados a preservar.

## Ao concluir uma tarefa

Relate os arquivos alterados, as verificações executadas, os resultados e as pendências reais. Se os testes não foram executados, diga isso explicitamente. Atualize apenas os documentos de contexto afetados, evitando copiar procedimentos já mantidos nos guias.

Quando houver decisão nova, registre em `02_DECISOES.md` sua data, motivo e confirmação. Quando uma dúvida for resolvida, atualize `05_DUVIDAS_E_PENDENCIAS.md` e transfira a decisão pertinente. Quando a implementação evoluir, revise a fotografia em `04_ESTADO_ATUAL.md` com a nova referência Git e evidências.

## Texto curto para retomar com um assistente

> Estamos trabalhando no CondoRoute. Leia README.md, docs/README.md, docs/04_PROMPT_MESTRE_CONDOROUTE.md e docs/contexto/README.md, seguindo os documentos de contexto ali indicados. Confira o estado real do checkout antes de assumir funcionalidades. Use dev como base e crie uma branch separada para cada implementação, com integração posterior por merge em dev. Preserve dados, identidade visual, isolamento entre condomínios, permissões e CSRF. Não confunda geometria salva com validação em campo ou roteamento automático. Minha tarefa é: [descrever a tarefa].
