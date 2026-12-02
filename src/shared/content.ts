/*
 * Todo o texto do site (en-US, regra do projeto: copy em inglês, USD, só cartão).
 * Itens que o Figma marca como HIPÓTESE / A CONFIRMAR / proposto receberam valores fictícios com tom final.
 * Procure por "FICTÍCIO" para revisar antes de publicar.
 */

export const PRICE = '$29'; // FICTÍCIO — preço proposto, a confirmar pelo cliente
export const PRICE_CENTS = '$29.00 USD';
export const PRICE_A11Y = '29 US dollars';
export const PRODUCT = 'The Household Ledger'; // FICTÍCIO — título provisório
export const BRAND = 'ebook vault hq';
export const CONTACT = 'hello@ebookvaulthq.com'; // FICTÍCIO — e-mail de contato
export const REFUND_DAYS = 14; // FICTÍCIO — reembolso proposto
export const UPDATE_MONTHS = 12;
export const DISCLAIMER =
  'Educational content only. Not personalized financial, investment, tax or legal advice. Your results depend on your own situation.';

export type StickerColor = 'blue' | 'white' | 'black' | 'pink';

export const nav = {
  brand: BRAND,
  links: [
    { href: '#method', label: 'method' },
    { href: '#inside', label: 'what’s inside' },
    { href: '#faq', label: 'faq' },
  ],
  cta: `buy — ${PRICE}`,
  menu: 'menu',
  close: 'close',
  skip: 'Skip to content',
};

export const cta = `get the ledger — ${PRICE}`;

export const hero = {
  title: 'put every dollar on one page.',
  body: 'a short ebook and a ready-made spreadsheet for your budget, debts and emergency fund.',
  meta: `one payment by card · ${REFUND_DAYS}-day refund`,
  sheetTitle: 'one page',
  sheetLabel: 'Sample figures, made up for illustration',
  sheet: [
    ['paycheck', '+2,400'],
    ['rent', '−1,100'],
    ['groceries', '−320'],
    ['card payment', '−250'],
    ['emergency fund', '−150'],
    ['left to plan', '580'],
  ],
  stickers: [
    { kind: 'burst', color: 'blue', label: ['ebook', '+ sheet'] },
    { kind: 'burst', color: 'pink', label: [PRICE, 'once'] },
    { kind: 'pill', color: 'blue', label: 'groceries' },
    { kind: 'pill', color: 'white', label: 'rent' },
    { kind: 'pill', color: 'black', label: 'card debt' },
  ],
};

export const method = {
  eyebrow: 'the method',
  title: 'four stickers. one page.',
  photoAlt: 'A hand writing bills into a monthly paper planner with a green pencil',
  steps: [
    {
      color: 'pink',
      n: 1,
      title: 'stick every bill',
      body: 'List what leaves your account each month. Each bill becomes one sticker.',
    },
    {
      color: 'blue',
      n: 2,
      title: 'give it a limit',
      body: 'Every category gets a number you decide, before the month starts.',
    },
    {
      color: 'white',
      n: 3,
      title: 'line up debts',
      body: 'Order cards and loans so you always know which one gets the extra dollar.',
    },
    {
      color: 'black',
      n: 4,
      title: 'fill the cushion',
      body: 'A small emergency line that grows a little every paycheck.',
    },
  ] satisfies { color: StickerColor; n: number; title: string; body: string }[],
};

export const sample = {
  eyebrow: 'look inside',
  title: 'the real spreadsheet. made-up numbers.',
  caption: 'Sample: monthly sheet — figures are fictional examples, not results.',
  head: ['category', 'planned', 'spent', 'left'],
  rows: [
    ['rent', '1,100', '1,100', '0'],
    ['groceries', '400', '320', '80'],
    ['card payment', '250', '250', '0'],
    ['emergency fund', '150', '150', '—'],
    ['fun money', '120', '64', '56'],
  ],
  note: 'Google Sheets + Excel. Formulas already in place; you only type your numbers.',
  photoAlt: 'Hands typing on a laptop with a budget spreadsheet open, next to a notebook and a cup of coffee',
};

export type PackItem = { title: string; sub: string; format: string };

export const inside = {
  title: 'what’s inside',
  photoAlt: 'Hands writing in an open notebook on a wooden table, with a cup of coffee and a croissant',
  items: [
    {
      title: 'The Household Ledger (ebook)',
      sub: '~80 pages · budget, debts and emergency fund, in plain words',
      format: 'PDF + EPUB',
    },
    {
      title: 'The Ledger spreadsheet',
      sub: 'Monthly sheet with categories, limits and what is left',
      format: 'Sheets + XLSX',
    },
    {
      title: 'Debt order worksheet',
      sub: 'Lists every card and loan in the order you pay them',
      format: 'Sheets + XLSX',
    },
    { title: 'Cushion tracker', sub: 'One line per paycheck for your emergency fund', format: 'Sheets + XLSX' },
    {
      title: `${UPDATE_MONTHS} months of updates`,
      sub: 'New versions of the ebook and sheets in your library',
      format: 'Email',
    },
  ] satisfies PackItem[],
};

export const audience = {
  title: 'who it’s for',
  photoAlt: 'A small wooden toy house with a red roof sitting on a black calculator',
  yes: {
    title: 'for you if',
    items: [
      'you have a regular income',
      'you never kept a budget past March',
      'you carry card or loan debt',
      'you want a method, not a lecture',
    ],
  },
  no: {
    title: 'not for you if',
    items: [
      'you want investing tips',
      'you want a get-rich plan',
      'you need business accounting',
      'you need personalized advice',
    ],
  },
};

export const pricing = {
  eyebrow: 'price',
  title: 'one payment. the whole ledger.',
  tagLabel: 'one-time · card only',
  tagSub: `ebook + spreadsheet + worksheets · ${REFUND_DAYS}-day refund`,
  photoAlt: 'A small pink clay piggy bank on a white table',
  refund: `${REFUND_DAYS}-day refund, no questions asked. Payments by 2thx, card only, prices in USD.`,
};

export const faq = {
  title: 'questions',
  items: [
    {
      q: 'Is this financial advice?',
      a: 'No. It is educational content: a method and a spreadsheet. It is not personalized financial, investment, tax or legal advice.',
    },
    {
      q: 'Do I need Excel?',
      a: 'No. The spreadsheets work in Google Sheets for free. Excel versions are included if you prefer them.',
    },
    {
      q: 'What if my debt is big?',
      a: 'The worksheet helps you see every balance and pick an order. It does not negotiate or consolidate debt; for that, talk to a nonprofit credit counselor.',
    },
    {
      q: 'How do I get the files?',
      a: 'Right after payment we email you a receipt and a sign-in link. Your library has the ebook (PDF and EPUB) and the sheets (copy to Google Sheets or download XLSX).',
    },
    {
      q: 'What if it’s not for me?',
      a: `Email ${CONTACT} within ${REFUND_DAYS} days and we refund you in full. No questions asked.`,
    },
  ],
};

export const finalCta = { title: 'stick it all on one page.' };

export const footer = {
  legal: [
    { href: '/terms', label: 'terms' },
    { href: '/privacy', label: 'privacy' },
    { href: '/refunds', label: 'refunds' },
    { href: '/disclaimer', label: 'disclaimer' },
  ],
  payments: 'Payments by 2thx · card only · prices in USD.',
  copyright: '© 2026 ebookvaulthq.com',
};

export const stickyBar = { price: PRICE, cta: 'get the ledger' };

export const checkout = {
  brand: '2thx · secure checkout',
  back: '← back to the ledger',
  order: 'Order',
  body: 'You pay on the secure hosted checkout (2thx · Stripe). Card details never touch this site; the receipt goes to your email.',
  pay: `pay ${PRICE}`,
  opening: 'Opening secure checkout…',
  terms: ['By paying you agree to the ', 'terms', ' and the ', 'refund policy', '. Card only · USD.'],
  error: 'We couldn’t open the secure checkout. No charge was made — please try again in a moment.',
};

export const paymentFailed = {
  title: 'Payment didn’t go through. No charge was made.',
  retry: 'try again',
  dismiss: 'dismiss',
};

export const thanks = {
  sticker: 'order confirmed',
  title: 'you’re in. open your ledger.',
  body: 'We sent the receipt and a sign-in link to your email. Start with page 1 of the sheet: list every bill.',
  order: (ref: string) => `Order ${ref}`,
  cta: 'open my library',
  steps: [
    'Make a copy of the Ledger spreadsheet.',
    'Stick every bill on it (10 minutes).',
    'Read chapter 1 of the ebook.',
  ],
  // Sem a referência devolvida pelo provedor não há como afirmar que houve pagamento (mesma regra do gta-vi).
  none: {
    sticker: 'no order found',
    title: 'we couldn’t find this order.',
    body: 'If you just paid, check your email for the receipt — or sign in with the email you used at checkout.',
    cta: 'back to the ledger',
  },
};

export const access = {
  title: 'your library',
  signIn: {
    body: 'Enter the email you used at checkout and we’ll send you a sign-in link. No password.',
    label: 'email',
    placeholder: 'you@example.com',
    submit: 'email me a sign-in link',
    sending: 'sending…',
    error: 'Enter the email you used at checkout.',
    note: 'Link expired? Ask for a new one here — your purchase is safe.',
  },
  // Mensagem genérica após o envio: nunca revela se um e-mail comprou.
  sent: {
    title: 'check your inbox.',
    body: (email: string) => `If ${email} has a purchase, a sign-in link is on its way. Open it on this device.`,
    demo: 'open the demo link',
    other: 'use a different email',
  },
  expired: {
    title: 'that link expired.',
    body: 'Sign-in links last 24 hours. Ask for a new one — it takes a few seconds.',
    cta: 'send me a new link',
  },
};

export type LibraryItem = { title: string; sub: string; format: string; action: 'download' | 'copy' };

export const library = {
  title: 'your ledger, all of it.',
  signedIn: (email: string) => `signed in as ${email} · v1.0 · updated 2026-11-06`, // FICTÍCIO — versão e data
  signOut: 'sign out',
  empty: {
    title: 'your files are on the way.',
    body: 'Your payment is still being confirmed by 2thx. This usually takes a minute; this page checks again on its own.',
    checking: 'checking again in a few seconds…',
  },
  actions: { download: 'download', copy: 'make a copy' },
  preparing: 'preparing…',
  ready: 'ready ✓',
  failed: 'failed — retry',
  items: [
    { title: 'The Household Ledger', sub: 'Start here: chapter 1', format: 'PDF · EPUB', action: 'download' },
    {
      title: 'The Ledger spreadsheet',
      sub: 'Make a copy in Google Sheets or download XLSX',
      format: 'Sheets · XLSX',
      action: 'copy',
    },
    { title: 'Debt order worksheet', sub: 'Use after week 1', format: 'Sheets · XLSX', action: 'copy' },
    { title: 'Cushion tracker', sub: 'One line per paycheck', format: 'Sheets · XLSX', action: 'copy' },
  ] satisfies LibraryItem[],
  changelog: `Changelog — v1.0 (2026-11-06): first release. Updates for ${UPDATE_MONTHS} months are free.`, // FICTÍCIO
};

export const notFound = {
  sticker: '404',
  title: 'this page isn’t on the sheet.',
  body: 'The link may be old or mistyped.',
  home: 'back to home',
  library: 'my library',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Last updated November 6, 2026';

// FICTÍCIO — textos legais-modelo; o Figma pede revisão jurídica antes de publicar.
export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'terms',
    title: 'terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT} is a digital product: an ebook and spreadsheets, delivered through your online library.`,
      },
      {
        h: 'Personal license',
        p: 'Your purchase gives you a personal, non-transferable license. Do not resell or republish the files.',
      },
      { h: 'Educational content', p: DISCLAIMER },
      {
        h: 'Payments',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      { h: 'Contact', p: `Questions about these terms: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'privacy',
    title: 'privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and name, to deliver the files and send your receipt. Card details stay with our payment processor, 2thx.',
      },
      {
        h: 'Your numbers stay yours',
        p: 'The spreadsheets live in your own Google account or computer. We never see what you type into them.',
      },
      { h: 'Analytics', p: 'We only measure visits if you agree, and never sell or share your data.' },
      { h: 'Your rights', p: `Ask for a copy of your data or for its deletion at any time: ${CONTACT}.` },
    ],
  },
  '/refunds': {
    eyebrow: 'refunds',
    title: `${REFUND_DAYS}-day refund, no questions asked`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Email ${CONTACT} within ${REFUND_DAYS} days of purchase with the email you used at checkout.`,
      },
      { h: 'No interview', p: 'We don’t ask why. You get a confirmation within two business days.' },
      { h: 'Back to your card', p: 'The refund goes back to the same card. It can take 5–10 business days to appear.' },
      { h: 'Access after a refund', p: 'Your library closes once the refund is processed.' },
    ],
  },
  '/disclaimer': {
    eyebrow: 'disclaimer',
    title: 'educational content only',
    updated: UPDATED,
    sections: [
      {
        h: 'Not advice',
        p: 'The Household Ledger is not personalized financial, investment, tax or legal advice. Talk to a licensed professional about your situation.',
      },
      {
        h: 'No promised results',
        p: 'We do not promise you will pay off debt, save a certain amount or reach any result. Results depend on your own situation.',
      },
      { h: 'Sample figures', p: 'Every number shown on this site is a made-up example for illustration.' },
    ],
  },
};
