# CondoRoute — frontend (React + TypeScript)

Interface do CondoRoute em React 19, TypeScript, Styled Components e PrimeReact 10.
Consome a API JSON `/api/*` do backend FastAPI (`app/api.py`), que reaproveita as
mesmas regras de permissão, validação e auditoria das rotas HTML antigas.

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173 (proxy para o backend)
npm run typecheck  # tsc --noEmit
npm test           # Vitest + Testing Library
npm run build      # typecheck + build de produção em dist/
```

O backend precisa estar rodando. Em desenvolvimento o Vite repassa `/api` e `/qr`
para `http://127.0.0.1:8000`; use outra porta com `VITE_BACKEND_URL`:

```bash
VITE_BACKEND_URL=http://127.0.0.1:8010 npm run dev
```

A mesma origem é necessária para o cookie de sessão e o token CSRF funcionarem.
Para que o QR Code abra a página pública no celular, ajuste `PUBLIC_BASE_URL` do backend.

## Estrutura

```
src/
├── components/   um diretório por componente: index.tsx, styles.tsx e types.ts
├── contexts/     autenticação (sessão + CSRF), tema claro/escuro, toasts
├── hooks/        consultas (TanStack Query) e utilitários
├── layouts/      estrutura autenticada (barra lateral por perfil)
├── pages/        uma página por rota
├── routes/       rotas e guardas por perfil (atalho; o backend é quem autoriza)
├── services/     cliente HTTP (CSRF, 401, erros) e funções da API
├── styles/       tokens do tema, estilos globais e paletas clara/escura
├── test/         configuração e utilitários de teste (fetch simulado)
└── types/        tipos dos contratos da API
```

## Decisões

- **Tema**: tokens em `styles/theme.ts`; as cores vêm de variáveis CSS por tema em
  `GlobalStyle`, que também reaponta o tema Lara do PrimeReact para a paleta do projeto.
  A preferência é salva em `localStorage` (`condoroute-theme`) e aplicada antes da primeira
  pintura (script em `index.html`), sem "flash".
- **PrimeReact** é usado onde traz comportamento difícil de reproduzir com acessibilidade
  (`DataTable`, `Dialog`, `Toast`). Campos, botões e selects são próprios (select nativo).
- **Movimento**: 80 ms em hover, 160 ms em menus e 240 ms em diálogos, com saída mais curta
  que a entrada; respeita `prefers-reduced-motion`.
- **Mapa**: Leaflet empacotado no build (sem CDN); tiles do OpenStreetMap. Carregado só na
  página pública.
- **Erros**: a API devolve os mesmos códigos HTTP das rotas HTML (401, 403, 404, 409, 422).
  O cliente converte em mensagens em português; 401 fora do login devolve ao login.

## Sistema de design

- **Tokens** (`src/styles/theme.ts`) e **paletas** (`GlobalStyle.tsx`): cores por papel, alturas únicas
  de controle (32/40/44 px), raios, sombras e movimento. O tema escuro usa degraus de superfície
  (fundo < cartão < elevado) e botões primários invertidos; não é uma inversão do claro. A troca
  de tema é animada (240 ms) e a escolha é salva.
- **Botões** (`components/Button`): `intent` define cor **e** ícone, para a mesma ação ter sempre o
  mesmo visual: `create`/`generate` (primária), `save`/`approve` (verde), `edit`/`reactivate`
  (destaque), `delete`/`reject`/`revoke` (vermelho), `cancel`/`view`/`back`/`download`/`external`/`copy`
  (neutro). Estados: hover, active (desce 1 px), focus-visible, disabled e loading (spinner no lugar
  do ícone, sem mudar a largura). `iconOnly` vira rótulo acessível + tooltip.
- **Sidebar** (`components/Sidebar`): recolhível (248 ↔ 72 px, 240 ms), com realce deslizante
  no item ativo, hover que "plana" entre itens, tooltips quando recolhida e gaveta no celular.
  A preferência fica em `localStorage` (`condoroute-sidebar`).
- **Tabelas e paginação**: `Table` (PrimeReact `DataTable` com pele própria), colunas secundárias
  somem no celular (`hide-sm`) e `Pagination` numerada com intervalo "Mostrando 11–20 de 23".
- **Carregamento**: `Skeleton*` (aparecem após 160 ms) no lugar de spinners; `QueryState` trata
  erro com nova tentativa.
- **Referências usadas**: Fluid Functionalism (tempos de movimento, realce que desliza, tooltip,
  menu), DevSloka (estados vazio/erro com ícone, cartões de rádio, indicador deslizante das abas)
  e PrimeReact (`DataTable`, `Dialog`, `Toast`).

## Credenciais de teste no login (somente desenvolvimento)

Em `npm run dev`, escolher **Admin** ou **Porteiro** preenche e-mail e senha de teste.

```bash
cp .env.development.example .env.development.local   # ajuste os valores (arquivo ignorado pelo git)
python ../scripts/seed_dev_users.py                   # cria esses usuários no banco de desenvolvimento
```

- O código lê `import.meta.env.DEV`, que o Vite troca por `false` em `vite build`; o `dist/` não
  contém as credenciais (verificado) e o seed recusa `APP_ENV=production`.
- Funcionalidade **temporária**: para remover, apague `src/utils/devCredentials.ts`, o `useEffect` e o
  `DevBanner` de `pages/Login`, `.env.development.example` e `scripts/seed_dev_users.py`.
