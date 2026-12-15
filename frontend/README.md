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
