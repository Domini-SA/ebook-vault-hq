# Ebook Vault HQ — site (The Household Ledger)

Landing page, checkout, área de login e biblioteca do infoproduto "The Household Ledger" (ebook + planilha de
finanças pessoais), na direção visual **A — Sticker Sheet** (o layout amarelo). Mesmo molde e stack do
`fit-bodys-pro`, `ler-bem`, `motor-page`, `test-drive-hub` e `ler-amanha`.
Fonte do design: as telas exportadas em `figma/` (00 capa, 01 Overview, 02 Research, 03 Brand, 04 Sitemap,
05 Visual Direction, 08 Development & Delivery, 09 Approval). O 06 (Website Design) e o 07 (Design System) da direção A
são montados no Figma pelo script `figma/sticker-sheet-06-07.js` (uma chamada `use_figma`).

Copy do site em **en-US**, preço em USD, só cartão (regra do projeto). Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5200
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/
npm run lint && npm run typecheck && npm test
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: Unbounded 900, Space Grotesk 400/500/700 — as fontes da direção A no 05).

## Telas

| Rota | Tela | Estados |
| --- | --- | --- |
| `/` | Home — desktop 1440 / mobile 390 | hero com planilha "one page", capa e figurinhas caindo; método em 4 figurinhas; planilha de exemplo; o que vem; para quem é / não é; preço; FAQ; CTA final; sticky bar (mobile); banner de pagamento recusado (`?checkout=failed`) |
| `/checkout` | Checkout 2thx | resumo → "Opening secure checkout…" (bloqueia duplo clique) → página hospedada · erro ao abrir; aviso legal visível |
| `/thanks` | /thanks | `?ref=` → "you’re in. open your ledger." + nº do pedido + 3 próximos passos · sem `ref` → "we couldn’t find this order." |
| `/access` | login | e-mail → link enviado (mensagem genérica) · link expirado |
| `/library` | biblioteca | downloads com "preparing… / ready ✓" · arquivos a caminho (`?order=pending`, checa de novo em 10 s) · sem sessão volta para `/access` |
| `/terms` `/privacy` `/refunds` `/disclaimer` | legais (sitemap 04) | |
| qualquer outra | 404 | selo "404" + "this page isn’t on the sheet.", `noindex` |

URLs de demonstração: `/access?token=demo` (abre a biblioteca), `/access?token=expired`, `/library?order=pending`,
`/library?download=fail`, `/thanks?ref=EV-DEMO`, `/?checkout=failed`.

## Onde mexer

| O quê | Onde |
| --- | --- |
| Todo o texto do site | `src/shared/content.ts` |
| Cores, tipos, raios, sombra de figurinha | `src/styles.css` (`@theme`, utilitários `display`, `label`, `sticker`) |
| Tokens de motion | `src/shared/motion/tokens.ts` |
| Figurinhas (Pill, Burst, queda), planilha "one page", capa do ebook | `src/shared/design-system/components/Sticker.tsx`, `Ledger.tsx` |

## Motion — "figurinhas que caem" (Framer Motion)

Tokens (os mesmos das variáveis do 07): `fast 150`, `base 260`, `drop 420`, `peel 200`, `stagger 90`, `reduced 120 ms`;
easing drop `(.34,1.56,.64,1)` e settle `(.2,.8,.2,1)`.

- **Hero:** o texto e o CTA já estão prontos no primeiro paint. A partir de 200 ms a planilha, a capa e as figurinhas caem
  de cima, uma a cada 90 ms, com leve exagero, e assentam na rotação final.
- **Scroll:** cada cartão do método e de "para quem é" cai ao entrar na tela; as linhas do pacote entram em sequência.
- **Hover:** botões e figurinhas levantam 2 px e a sombra cresce; nas figurinhas a ponta descola (peel). Ao clicar, o botão "cola".
- **Reduced motion:** tudo já colado, sem queda nem exagero; a sticky bar aparece sem deslizar; o spinner do checkout fica
  parado e o texto "Opening secure checkout…" continua visível.

## Conteúdo fictício

Itens marcados como HIPÓTESE / A CONFIRMAR no Figma (preço US$ 29, título "The Household Ledger", e-mail
`hello@ebookvaulthq.com`, reembolso de 14 dias, versão/changelog e textos legais) estão com **valores fictícios de tom
final**. Procure por `FICTÍCIO` em `src/shared/content.ts` antes de publicar. Autor fica de fora (em aberto no 09).
Todos os números da planilha são exemplos e estão rotulados como tal. O aviso educativo aparece no hero, no preço, no
checkout e no rodapé.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

A cobrança nasce no endpoint Node `server/checkout.mjs`, que chama a API do Dominipay
(`POST /api/wallet/deposit/payment`) e devolve o `checkout_url` da página hospedada do Stripe
Connect. O browser nunca vê `token`/`secret` e nenhum dado de cartão passa pelo site.

1. `/checkout`: a pessoa clica **pay $29** → `POST /api/checkout` com `{ product: 'ledger', ref }` (ref `EV-…`).
2. O servidor monta `{ token, secret, amount, method_pay: 'card', postback, return_url }` e redireciona para o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`. Sem `ref` (ou `session_id`), `/thanks` mostra "we couldn’t find this order".
4. O `postback` aponta para `/api/webhook`, que hoje só registra o recebimento — liberar a biblioteca entra ali.

```bash
cp .env.example .env   # preencha DOMINIPAY_TOKEN, DOMINIPAY_SECRET e PUBLIC_SITE_URL
npm run checkout       # sobe o endpoint em :8787 (lê o .env)
npm run dev            # /api/* é proxiado para :8787 (também no npm run preview)
```

Sem as credenciais o endpoint responde `503 not_configured` e o checkout mostra um erro genérico — nada é cobrado.
O valor é definido no servidor (`PRICES` em `server/checkout.mjs`, `ledger: 29`), não no cliente: o preço enviado pelo
browser é ignorado. Ao mudar `PRICE` em `src/shared/content.ts`, atualize os dois.

Em produção, o nginx faz `location /api/ → 127.0.0.1:8787` (ver `deploy/ebook-vault.conf`) e o processo roda sob
systemd/supervisor.

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages; aqui seguimos o molde dos outros sites (React + Framer Motion, nginx + endpoint Node).
- O 04 lista checkout com estados de cartão (preenchendo, validação, recusado). Como o cartão é digitado na página do
  provedor, o `/checkout` daqui mostra só o resumo e o botão; recusado e erro de rede acontecem lá, e o retorno recusado
  cai no banner da home.
- Analytics não foi ligado: o 08 pede "somente se contratado, respeitando consentimento".
