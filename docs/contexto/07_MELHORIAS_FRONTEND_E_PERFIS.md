# Melhorias de front-end, perfis e gestão de usuários

Registrado em 14/12/2026 a partir das orientações do responsável pelo projeto. Este documento descreve trabalho futuro; nenhuma funcionalidade foi implementada nesta tarefa documental.

## Direção confirmada para o front-end

Criar uma nova experiência de front-end que interprete o perfil autenticado (`superadmin`, `admin` ou `porter`) e apresente navegação, telas e ações adequadas a ele. Preservar a identidade visual atual do CondoRoute, com uma apresentação mais intuitiva e menos genérica — descrita pelo responsável como ter menos “cara de IA”. Uma revisão mais aprofundada de UX/UI está prevista para depois, sem data definida.

A adaptação visual deve acompanhar as permissões do backend, preservando sessões, CSRF, isolamento por condomínio e revogação dos links. Ocultar um menu não substitui a autorização das rotas.

Na branch `feat/painel-porteiro`, o login passa a oferecer a escolha visual entre Admin e Porteiro. O backend confere essa escolha contra o perfil real salvo no banco; superadmin e admin usam Admin. O porteiro é enviado para `/portaria`, que apresenta um painel próprio com a identidade visual existente. Admin e superadmin continuam no `/dashboard`. A rota `/dashboard` redireciona porteiros para `/portaria`; `/manage` e `/condominios/{id}` passam a bloquear porteiros no backend.

## Experiência pretendida por perfil

| Perfil | Público e alcance pretendidos | Situação da definição |
| --- | --- | --- |
| Porteiro (`porter`) | Acesso somente à área de Portaria e QR Code, no condomínio ao qual está vinculado. | Implementação inicial na branch `feat/painel-porteiro`; detalhes finos das ações ainda podem ser revistos pela equipe. |
| Admin (`admin`) | Síndico vinculado a um único condomínio; terá tela própria para visão geral e gerenciamento desse condomínio, incluindo cadastro de lotes/residências. | Decisão confirmada em 15/12/2026; tela específica ainda pendente. |
| Superadmin (`superadmin`) | Uso pelo responsável e pela equipe, com gestão global pelo dashboard. | Direção solicitada; operações específicas ainda exigem detalhamento. |

O superadmin permanece global. O admin representa a gestão de um condomínio. A expressão “gerenciar tudo” define o alcance administrativo pretendido, mas não elimina controles de segurança, auditoria ou preservação dos dados.

Para o admin, o fluxo pretendido é entrar e encontrar diretamente o gerenciamento do seu condomínio, sem precisar escolher entre condomínios. A interface deve mostrar apenas informações e ações desse vínculo. O backend deve impor o mesmo limite em cada rota; o vínculo existente em `User.condo_id` é a base para isso. A tela atual de gestão por condomínio pode servir de referência funcional e visual, mas a nova experiência do síndico ainda precisa ser desenhada e implementada.

O código atual utiliza a entidade `House` para residências, identificadas por quadra e número. O cadastro de “lotes” mencionado para o admin precisa ser alinhado a essa nomenclatura; ainda não foi decidida a criação de uma entidade separada.

## Redefinição de senha pelo superadmin

Requisito solicitado: adicionar ao superadmin a funcionalidade de redefinir a senha de usuários.

O sistema atual armazena hashes de senha e não oferece esse fluxo. Redefinir significa estabelecer uma nova senha; a senha original não deve ser exibida ou recuperada do hash.

Antes da implementação, definir:

- Quais contas o superadmin poderá redefinir, incluindo sua própria conta e outros superadmins.
- Como a pessoa receberá o novo acesso e se haverá troca obrigatória no próximo login.
- Como tratar sessões existentes após a redefinição.

A implementação deverá preservar a política de senha, a autorização no backend e o CSRF, e registrar a operação sem incluir senhas nos eventos de auditoria. Esses são critérios técnicos de continuidade com os controles do projeto; os detalhes do fluxo ainda estão abertos.

## Exclusão de usuários por admin e superadmin

Requisito adicional solicitado em 14/12/2026: disponibilizar exclusão de usuários no painel para os perfis admin e superadmin. O pedido surgiu da necessidade de remover uma conta de porteiro antes de uma nova implementação. Após a documentação inicial, o responsável também solicitou implementar a função. Ela foi preparada na branch `feat/exclusao-usuarios`; integração e validação completa ainda estão pendentes.

A função deve respeitar o alcance dos perfis: admin somente no próprio condomínio e superadmin com alcance global. Porteiros não devem receber essa permissão. As verificações devem existir no backend e preservar CSRF e auditoria.

Comportamento implementado nesta branch:

- Exclusão definitiva da conta, expressamente indicada na confirmação, preservando auditoria e dados do condomínio. Desativação reversível, prevista no prompt mestre, permanece como funcionalidade distinta ainda pendente.
- Admin exclui somente porteiros do próprio condomínio, seguindo a hierarquia já usada no cadastro. Superadmin exclui contas de qualquer condomínio e outros superadmins.
- Exclusão da própria conta é bloqueada; a operação também protege o último superadmin ativo.
- Uma página apresenta nome, e-mail, perfil e condomínio antes da confirmação explícita por POST com CSRF.
- As requisições seguintes de uma sessão da conta removida deixam de encontrar um usuário válido e são rejeitadas.

O pedido de remoção pontual não comprova que uma conta já foi excluída; o resultado operacional deve ser confirmado no banco utilizado pela aplicação.

Os resultados e limitações da verificação estão em [08_ENTREGA_EXCLUSAO_USUARIOS.md](08_ENTREGA_EXCLUSAO_USUARIOS.md).

## Visualização dos usuários no MySQL Workbench

Problema relatado: o responsável não consegue visualizar `users` no MySQL Workbench e deseja melhorar a consulta dos usuários cadastrados.

O modelo atual declara a tabela `users`, e a página “Usuários e permissões” consulta usuários pelo banco da aplicação. Isso não confirma qual instância ou schema está selecionado no Workbench. Não houve conexão ao banco nem diagnóstico do Workbench nesta tarefa.

O Compose inspecionado usa MySQL no serviço `db`, sem publicação de uma porta desse serviço para o host. A aplicação também admite SQLite fora dessa configuração. Esses fatos são pontos para investigação, não uma conclusão sobre a causa do problema relatado.

Próxima investigação proposta:

1. Confirmar qual banco a aplicação em execução utiliza, sem expor credenciais.
2. Comparar a instância e o schema acessados pela aplicação e pelo Workbench.
3. Verificar conectividade, permissões e atualização da lista de tabelas.
4. Documentar a configuração necessária para consultar os usuários existentes, preservando os dados.

Não há decisão de criar outro banco, migrar dados ou instalar uma nova ferramenta de administração. A necessidade relatada é conseguir visualizar os registros existentes.

## Reunião sobre a stack do front-end

O responsável informou uma reunião com os colaboradores para o dia seguinte à conversa, previsto como 15/12/2026. Nela será decidida a stack do front-end para apoiar uma interface mais intuitiva e com menos aparência genérica.

Até essa definição, a stack implementada permanece FastAPI com Jinja, HTML, CSS e JavaScript. Não foi escolhido framework substituto nem autorizada uma migração nesta tarefa.

Pauta a confirmar com a equipe:

- Stack do front-end e integração com a autenticação existente.
- Limites exatos da área do porteiro e das ações sobre QR Codes.
- Detalhes das ações do síndico/admin e significado de lotes no modelo atual.
- Escopo da gestão global, incluindo eventual criação de outros superadmins, indisponível no formulário atual.
- Fluxo de redefinição de senha e prioridade da investigação do Workbench.

Após a reunião, registrar as decisões em [02_DECISOES.md](02_DECISOES.md), atualizar as questões em [05_DUVIDAS_E_PENDENCIAS.md](05_DUVIDAS_E_PENDENCIAS.md) e revisar este documento. Não registrar sugestões discutidas como aprovadas sem confirmação.
