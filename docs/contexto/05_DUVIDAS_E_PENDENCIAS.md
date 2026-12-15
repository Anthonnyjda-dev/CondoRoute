# Dúvidas e pendências

Registro inicial em 14/12/2026. As perguntas abaixo organizam assuntos ainda sem resposta confirmada na conversa. Não representam compromissos de implementação nem uma ordem de prioridade aprovada.

## Perguntas de produto e piloto

- O Condomínio Zilda será o piloto? Quem autorizará e acompanhará os testes?
- Quem confirmará as coordenadas da entrada da residência, portarias e caminhos internos em campo?
- Quais informações serão suficientes para orientar uma entrega no primeiro piloto?
- Como medir o resultado: conclusão da entrega, tempo para localizar a casa ou necessidade de ajuda da portaria?
- O piloto precisa de geometria interna desde o início ou começa com destino, referência e mapas externos?
- Quem poderá marcar um percurso como verificado e qual evidência será exigida?
- Uma residência acessível por portarias diferentes precisará de um percurso para cada entrada? Hoje a geometria pertence à residência, enquanto o link pode selecionar uma portaria.
- Os links terão prazo de validade ou continuarão válidos até revogação? A implementação inspecionada não possui expiração automática.

## Perguntas de operação

- Onde será hospedado o piloto, com qual domínio e responsável pela operação?
- Como serão definidos backup, retenção e testes de restauração?
- Como será o fluxo de redefinição de senha pelo superadmin, agora solicitado, e o procedimento de desligamento de usuários?
- Quais dados e eventos precisam ser mantidos, por quanto tempo e com acesso de quem?
- Qual será a estratégia futura para ruas internas: geometria manual, grafo próprio ou serviço externo?

## Pendências técnicas documentadas ou observadas

- Front-end adaptado a superadmin, admin e porteiro, preservando a identidade visual; stack ainda a decidir pela equipe.
- Tela própria do admin/síndico para gerenciar exclusivamente o condomínio vinculado à sua conta, conforme decisão de 15/12/2026.
- Redefinição de senha pelo superadmin, com detalhes do fluxo a definir.
- Validar os testes de integração e integrar a branch `feat/exclusao-usuarios`, com exclusão definitiva por admin e superadmin. Desativação reversível permanece pendente. Ver relatório em `08_ENTREGA_EXCLUSAO_USUARIOS.md`.
- Investigação da dificuldade de visualizar `users` no MySQL Workbench, sem causa confirmada.

- HTTPS, domínio e `PUBLIC_BASE_URL` acessível aos celulares do piloto.
- Migrações versionadas com Alembic.
- Limitação de tentativas de login e recuperação de acesso.
- Complementação do ciclo de vida de usuários e dos cadastros administrativos.
- Interface e regras de cadastro e verificação de percursos.
- Testes de integração para autenticação, CSRF, papéis, isolamento entre condomínios e ciclo de vida dos links.
- Validação com MySQL e testes E2E em navegador.
- Backups automáticos com restauração testada e monitoramento.
- Definição do tratamento de privacidade e dados.
- Roteamento interno calculado e navegação por voz, caso sejam priorizados futuramente.

## Questões para a reunião da equipe

Reunião informada como prevista para 15/12/2026. Consulte [o registro das melhorias](07_MELHORIAS_FRONTEND_E_PERFIS.md) para o contexto completo.

- Qual stack será adotada no front-end?
- O porteiro ficará restrito a Portaria e QR Code? Quais ações estarão disponíveis nessa área?
- Além da visão geral e cadastro de lotes/residências já definidos para o síndico/admin, quais ações adicionais estarão na sua tela?
- “Lote” corresponde à residência (`House`) atual ou requer outro tratamento?
- O superadmin poderá criar outros superadmins e redefinir senhas de quais contas?
- Qual instância e schema estão abertos no Workbench e qual banco a aplicação em execução utiliza?

## Sugestão para planejar a próxima etapa

Definir o objetivo e os critérios de sucesso do primeiro piloto, então priorizar os fluxos e verificações necessários para esse objetivo. Esta é uma sugestão de organização, não uma decisão já aprovada de escopo ou cronograma.
