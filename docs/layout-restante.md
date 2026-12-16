# Layout: o que ainda falta

Levantamento feito em 15/12/2026, na branch `feat/frontend-react`, depois da segunda rodada de
modernização visual (89 testes do frontend e 48 do backend passando; roteiro no Chrome sem erros de console).
Este arquivo lista o que **não** foi feito ou foi feito pela metade, em ordem de importância.
O que já está pronto está descrito em `frontend/README.md`.

## 1. Pedido que não foi atendido

| Item | Situação | O que falta |
|---|---|---|
| **Edição de condomínios** | Não implementada | O backend só cria condomínios, não edita. Criar o endpoint é funcionalidade nova no backend e precisa de autorização. Proposta: `PUT /api/condos/{id}` (nome, só superadmin, com auditoria) e um modal de edição no cartão do condomínio. O botão `edit` e o modal já têm padrão pronto. |

## 2. Telas e componentes que ficaram para trás

1. **Página pública do entregador (`/r/:token`) não foi redesenhada.** Só trocou os botões para o
   novo componente. Continua com o visual da primeira migração.
   - **Bug visível:** nos botões "Minha localização" e "Parar GPS" o ícone fica colado ao texto
     (os ícones foram colocados dentro do texto, com `icon={false}`, e sem espaçamento).
   - O carregamento ainda usa um spinner centralizado, em vez de skeleton.
   - A tela "Este acesso não está disponível" é só texto; falta usar o `EmptyState` com ícone.
   - O mapa não acompanha o tema escuro (os tiles do OpenStreetMap ficam claros; os popups do
     Leaflet têm cor fixa).
2. **Tablet (641–900 px):** a Portaria empilha tudo em uma coluna e deixa muito espaço vazio
   ao lado do formulário. Dá para manter duas colunas a partir de ~720 px.
3. **Outras listas sem paginação nem ordenação.** Só "Links gerados" é paginada (no servidor).
   Usuários, residências, portarias e condomínios mostram tudo de uma vez. O filtro de todas é só
   busca por texto, sem ordenação por coluna. A paginação pode ser feita no cliente, sem mexer
   no backend.
4. **Intenções de botão sem uso:** `approve`, `reject` e `view` existem no sistema de botões, mas o
   app não tem fluxo de aprovar, reprovar nem visualizar. Não foram inventados.
5. **Componentes que não passaram pela revisão visual:** `Notice`, `Spinner`, `Modal` (cabeçalho)
   e o cartão de boas-vindas do porteiro continuam como na primeira migração.

## 3. Inconsistências e dívidas conhecidas

- **Estilos inline restantes** (deveriam ir para `styles.tsx`):
  `pages/Manage/index.tsx` e `pages/CondoDetail/index.tsx` (recuo de 20 px do estado vazio),
  `pages/Dashboard/index.tsx` (rodapé do estado vazio), `components/QueryState` (spinner),
  `components/Topbar` (margem da etiqueta), `components/Skeleton/variants.tsx` e
  `pages/Portaria` (largura máxima do skeleton do QR). Os `style` do Modal, Tabs, Tooltip e
  Sidebar são dinâmicos e legítimos.
- **Estrutura de arquivos:** `Avatar`, `Brand`, `QueryState` e `ThemeToggle` não têm
  `styles.tsx`/`types.ts`, e `Notice` não tem `types.ts`. Pelo combinado ("quando necessário")
  é aceitável, mas vale padronizar.
- **Seta do `Select`:** é um SVG com cor fixa (`#718294`) e não acompanha o tema.
- **Ícones:** a seleção foi feita só com `lucide-react`; não há revisão de proporção ícone/texto
  em todos os botões.
- **Sidebar:** não tem atalho de teclado para recolher (a referência Fluid usa `[`), nem
  redimensionamento por arraste. A transição do tooltip entre itens vizinhos é um novo tooltip por
  item, sem o "deslize em grupo" da referência.
- **Referências não aproveitadas:** Torph (texto que se transforma) não foi usado por falta de
  necessidade real; Animate UI não pôde ser lido (páginas renderizadas no cliente); nenhuma
  biblioteca de animação (`motion`) foi adicionada, e todo o movimento é CSS.

## 4. Validação que não foi feita

- **Capturas que não revi uma a uma:** `03` (dashboard), `08`, `11`, `13`, `15`, `20`, `23` e `24`
  do roteiro (as demais foram revistas).
- **Acessibilidade:** não houve auditoria de contraste (WCAG) nem passagem do `axe`; leitor de
  tela e navegação completa por teclado só foram verificados pelos testes unitários.
- **Desempenho:** não rodei Lighthouse. Pelo build: pacote principal de 504 kB (154 kB
  comprimido), CSS de 180 kB (a maior parte é o tema Lara do PrimeReact inteiro) e duas fontes
  Inter variáveis de ~350 kB que o tema emite mas o app não usa. Dá para importar só o CSS dos
  componentes usados e remover essas fontes.
- **Navegadores:** testado só no Chrome. O layout usa `color-mix()` e `:has()` (cartões de rádio);
  falta conferir Firefox e Safari.
- **Não testado:** GPS do entregador (exige HTTPS e aparelho real), MySQL e impressão do QR Code.
- **O roteiro de navegador não está no repositório.** Ele rodou a partir de uma pasta temporária,
  então não há teste visual automatizado contra regressões. Sugestão: versionar como testes
  Playwright (`frontend/e2e/`) com capturas de referência.
- **Componentes sem teste próprio:** `Notice`, `Avatar`, `Metric`, `Panel`, `Brand`, `ChoiceCards`,
  `SearchInput`, `Topbar` e as variantes de `Skeleton` (são exercitados só indiretamente pelos
  testes de fluxo).

## 5. Entrega (combinado antes, ainda pendente)

- Dockerfile em dois estágios (Node gera o `dist`, o Python serve) e FastAPI servindo
  `frontend/dist` com fallback do SPA.
- Remover as rotas e os templates HTML antigos e portar `test_porter_login.py` e
  `test_user_deletion.py` para a API.
- `requirements.txt` fixa `pydantic==2.11.3`, que não instala no Python 3.14 (o backend roda e
  passa nos testes com as versões atuais). Decidir entre fixar versões novas ou manter o 3.12 do Docker.
- A pasta `referencia/` (imagem de referência visual) está sem versionar; decidir se entra no
  repositório ou fica ignorada.

## 6. Remoção futura, já prevista

O preenchimento automático de credenciais de teste no login é temporário. Para remover: apagar
`frontend/src/utils/devCredentials.ts`, o `useEffect` e o `DevBanner` de `pages/Login`,
`frontend/.env.development.example`, `scripts/seed_dev_users.py` e as linhas de `.gitignore`
referentes a `frontend/.env.*.local`.
