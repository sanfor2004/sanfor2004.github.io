export const site = {
  name: 'Sanfor2004',
  url: 'https://sanfor2004.com',
  /** The one job title, used in the page data and the llms files. */
  role: 'Software Engineer (Full Stack, Application Security, AI Security)',
  description:
    'Secure web apps, APIs and automation that save businesses hours of manual work. By Ahmed (Sanfor), a software engineer in Alexandria.',
  email: 'contact@sanfor2004.com',
  bookCall: 'https://cal.com/sanfor2004/free-call',
  calLink: 'sanfor2004/free-call', // Cal.com embed: user/event
  calNamespace: 'free-call',
  gaId: 'G-7B8D7CCSRQ', // GA4 (public measurement ID)
  linkedin: 'https://www.linkedin.com/in/sanfor2004',
  upwork: 'https://www.upwork.com/freelancers/~0108502d49f0acdd84',
  contra: 'https://contra.com/sanfor2004',
  location: 'Alexandria, EG',
};

/** /contact/ direct links. */
export const contact = {
  links: [
    { k: 'Email', v: site.email, href: `mailto:${site.email}` },
    { k: 'LinkedIn', v: site.linkedin.replace('https://www.', ''), href: site.linkedin },
    { k: 'Upwork', v: 'Hire me on Upwork', href: site.upwork },
    { k: 'Contra', v: site.contra.replace('https://', ''), href: site.contra },
  ],
};

/** `image` (800×500, public/images/apps/) shows on the right side of the menu while the item is hovered. */
export type MenuItem = { label: string; desc: string; href: string; tag?: string; image?: { src: string; alt: string } };
export type MenuColumn = { heading?: string; items: MenuItem[] };

/** About menu: everything about me and what I made. */
export const aboutMenu: MenuColumn[] = [
  { items: [
    { label: 'About me', desc: 'Who I am, and how I build and secure software', href: '/about/' },
    { label: 'Work', desc: 'Client projects, products and open source', href: '/projects/' },
    { label: 'Articles', desc: 'Backend, security and design patterns', href: '/articles/' },
    { label: 'Art', desc: 'My paintings and drawings', href: '/art/' },
  ]},
];

/** Services menu. Every item has its own page. */
export const serviceMenu: MenuColumn[] = [
  { heading: 'What I build', items: [
    { label: 'Backend & APIs', desc: 'Laravel, Django & Node that stay fast under real traffic', href: '/services/backend/' },
    { label: 'Automation', desc: 'Copy-paste work turned into pipelines that run themselves', href: '/services/automation/' },
    { label: 'AI integration', desc: 'LLMs wired into real workflows, with guardrails', href: '/services/ai/' },
    { label: 'Payments', desc: 'Checkout, subscriptions & payouts that reconcile to the cent', href: '/services/payments/' },
  ]},
  { heading: 'Specialties', items: [
    { label: 'ERP integration', desc: 'Odoo, SAP, Dynamics 365 & NetSuite', href: '/services/erp/' },
    { label: 'Application security', desc: 'Your app checked the way an attacker would do it', href: '/services/security/' },
  ]},
];

/** Applications menu: things people can use. Items without their own page go to GitHub. */
export const appMenu: MenuColumn[] = [
  { items: [
    { label: 'Sanfor RR Roulette', tag: 'Community', desc: 'A free guide for the roulette in ROB RUN, with the real odds', href: '/applications/rr-roulette/',
      image: { src: '/images/apps/rr-roulette.webp', alt: 'Sanfor RR Roulette: the app window over the roulette table of the game, with the picks marked' } },
    { label: '360Vision', desc: 'A studio for 360° property tours, with hotspots and floor plans', href: 'https://github.com/sanfor2004/360vision',
      image: { src: '/images/apps/360vision.webp', alt: '360Vision: a living room in the tour editor, with the settings and the floor plan on the right' } },
    { label: 'Mint Woodland Pet', desc: 'A pixel-art pet that lives on your Windows desktop', href: 'https://github.com/sanfor2004/mint-woodland-pet',
      image: { src: '/images/apps/mint-woodland-pet.webp', alt: 'Mint Woodland Pet: a green pixel-art creature with a flower, in a sunny forest' } },
    { label: 'XGS', desc: 'Search with Google dorks, on normal and onion sites', href: 'https://github.com/sanfor2004/XGS',
      image: { src: '/images/apps/xgs.webp', alt: 'XGS: the start menu of the tool in a black terminal' } },
    { label: 'XCVE', desc: 'Look up a known security hole by its CVE number', href: 'https://github.com/sanfor2004/XCVE',
      image: { src: '/images/apps/xcve.webp', alt: 'XCVE: the start menu of the tool in a black terminal' } },
  ]},
];

/** Top menu. An item with a `menu` opens on hover, click or keyboard; the others are plain links. */
export const nav: { label: string; href?: string; menu?: MenuColumn[] }[] = [
  { label: 'About', menu: aboutMenu },
  { label: 'Services', menu: serviceMenu },
  { label: 'Applications', menu: appMenu },
  { label: 'Links', href: '/links/' },
];

export const footerLinks = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: 'https://github.com/sanfor2004' },
  { label: 'Upwork', href: site.upwork },
  { label: 'X', href: 'https://x.com/Sanfor2004_' },
  { label: 'YouTube', href: 'https://youtube.com/@sanfor2004' },
];

export const linkGroups = [
  { name: 'Freelance', links: [
    { label: 'Upwork', href: site.upwork },
    { label: 'Contra', href: site.contra },
    { label: 'Cal.com', href: site.bookCall },
  ]},
  { name: 'Live', links: [
    { label: 'YouTube — Live', href: 'https://youtube.com/@sanfor2004/streams' },
  ]},
  { name: 'Writing', links: [
    { label: 'DEV', href: 'https://dev.to/sanfor2004' },
    { label: 'Medium', href: 'https://medium.com/@Sanfor2004' },
  ]},
  { name: 'Founder & tech', links: [
    { label: 'GitHub', href: 'https://github.com/sanfor2004' },
    { label: 'Product Hunt', href: 'https://producthunt.com/@sanfor2004' },
    { label: 'Indie Hackers', href: 'https://indiehackers.com/sanfor2004' },
    { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/33080645/ahmed-abdelaziz-sanfor' },
    { label: 'TryHackMe', href: 'https://tryhackme.com/p/sanfor2004' },
  ]},
  { name: 'Design & video', links: [
    { label: 'Behance', href: 'https://be.net/sanfor2004' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/Sanfor2004/' },
    { label: 'YouTube', href: 'https://youtube.com/@sanfor2004' },
  ]},
  { name: 'Social', links: [
    { label: 'LinkedIn', href: site.linkedin },
    { label: 'X', href: 'https://x.com/Sanfor2004_' },
    { label: 'Instagram', href: 'https://instagram.com/sanfor2004.official' },
    { label: 'Threads', href: 'https://threads.com/@sanfor2004.official' },
    { label: 'Bluesky', href: 'https://bsky.app/profile/sanfor2004.com' },
    { label: 'Reddit', href: 'https://reddit.com/user/sanfor2004' },
  ]},
];

/** The painted story series. Order matters: it is the story. */
export const figures = {
  quietMachine: { src: '/images/fig-01-quiet-machine.webp', fig: 'Fig. 01 — The quiet machine', alt: 'Painting: a young man at a wooden workbench watching a small paper machine, orange paper strips flowing across the floor like waves' },
  nightShift: { src: '/images/fig-02-night-shift.webp', fig: 'Fig. 02 — The night shift', alt: 'Painting: the same man late at night, buried in stacks of paper, copying numbers by hand under a desk lamp' },
  runsOnItsOwn: { src: '/images/fig-03-runs-on-its-own.webp', fig: 'Fig. 03 — It runs on its own', alt: 'Painting: he relaxes with a cup of tea while the machine runs on its own, orange paper strips flowing out the window toward the city' },
  firstConversation: { src: '/images/fig-04-first-conversation.webp', fig: 'Fig. 04 — The first conversation', alt: 'Painting: he and a client talk across the workbench over tea while a hand sketches a simple diagram' },
  yoursToKeep: { src: '/images/fig-05-yours-to-keep.webp', fig: 'Fig. 05 — Yours to keep', alt: 'Painting: at sunrise he hands a client a small wrapped paper machine at the workshop door' },
};

/**
 * About page self-portrait (painting); `avatar` is a square face crop for the article author card.
 * Originals kept beside them. The previous photo (ahmed-abdelaziz.png/.webp) stays as the old version.
 */
export const portrait = {
  src: '/images/ahmed-self-portrait.webp',
  avatar: '/images/ahmed-self-portrait-avatar.webp',
  alt: 'Painted self-portrait of Ahmed at a wooden desk by a window, sketching a diagram with an orange pencil',
  fig: 'Fig. — Self-portrait',
  width: 806,
  height: 1003,
};

/**
 * /art/ gallery. Order, titles and alt text carried over from the previous site.
 * Files are web-sized WebP copies; the full-resolution originals sit beside them.
 */
export const artworks = [
  { src: '/images/art/gallery/lameees.webp', width: 924, height: 1200, title: 'Lameees / portrait', alt: 'Original anime-style digital portrait of a brown-haired character with Pikachu ears and green clothing.' },
  { src: '/images/art/gallery/charmeleon.webp', width: 1200, height: 1200, title: 'Charmeleon study', alt: 'Original digital fan-art drawing of Charmeleon with an orange flaming tail on a dark gray background.' },
  { src: '/images/art/gallery/horse-drawing.webp', width: 1200, height: 900, title: 'Horse portrait', alt: 'Original sepia horse portrait drawing by Ahmed Abdelaziz, showing a horse head, flowing mane, and hand-drawn signature.' },
  { src: '/images/art/gallery/lameees-2.webp', width: 924, height: 1200, title: 'Lameees / wink', alt: 'Original anime-style digital portrait of a brown-haired character with Pikachu ears, winking.' },
  { src: '/images/art/gallery/flower.webp', width: 934, height: 918, title: 'Orange bloom', alt: 'Original digital drawing of a bright orange five-petal flower with a green stem.' },
  { src: '/images/art/gallery/bulbasaur.webp', width: 1200, height: 1200, title: 'Bulbasaur / garden cap', alt: 'Original digital drawing of Bulbasaur wearing a dark green hat with a white flower.' },
  { src: '/images/art/gallery/butterflyfree.webp', width: 1200, height: 1200, title: 'Butterfly creature', alt: 'Original digital drawing of a purple butterfly-inspired creature with pink antennae and blue details.' },
  { src: '/images/art/gallery/pidgey.webp', width: 1200, height: 1200, title: 'Pidgey / call', alt: 'Original digital drawing of Pidgey with an open beak and layered brown feathers.' },
  { src: '/images/art/gallery/wartortle.webp', width: 1200, height: 1200, title: 'Wartortle / focus', alt: 'Original digital drawing of Wartortle with blue ears and determined eyes.' },
  { src: '/images/art/gallery/gum.webp', width: 1200, height: 895, title: 'Violet portrait', alt: 'Original chibi-style digital portrait of a purple-haired character with closed eyes and pink cheeks.' },
  { src: '/images/art/gallery/rattata.webp', width: 1200, height: 1200, title: 'Rattata / run', alt: 'Original digital drawing of a purple Rattata in a crouching pose.' },
  { src: '/images/art/gallery/kakuna.webp', width: 1200, height: 1200, title: 'Kakuna study', alt: 'Original digital drawing of Kakuna, a yellow cocoon-like creature, on a white background.' },
  { src: '/images/art/gallery/tiger.webp', width: 1200, height: 626, title: 'Tiger / line study', alt: 'Original golden line-art drawing of a tiger head on a transparent background.' },
  { src: '/images/art/gallery/hand.webp', width: 1200, height: 479, title: 'Hands and orb', alt: 'Original digital drawing of yellow cartoon hands holding a pale orb.' },
  { src: '/images/art/gallery/horse-far-view.webp', width: 1200, height: 651, title: 'Horse / gallop', alt: 'Original sepia line drawing of a galloping horse with a flowing mane and tail, hatched shading and a hand-drawn signature, on a transparent background.' },
];

export const stats = [
  { value: '5.4M+', label: 'leads processed' },
  { value: '53,000+', label: 'orders handled' },
  { value: '$1.35M+', label: 'in payments processed' },
];
/** Context line under the home stats. Owner's wording (2026-10-10); years match About's Skylimit 2022 – 2026. */
export const statsNote = 'Across 3+ years at Skylimit LLC building lead-gen, telephony and payments systems.';

// Home "Trusted by" strip: company wordmarks linking out, followed by "and more".
export const clients = [
  { name: 'ErateApp', href: 'http://erateapp.com/' },
  { name: 'Skylimit', href: 'https://skylimitapp.com/' },
  { name: 'Isomorphic', href: 'https://theisomorphic.com/' },
];

export const services = [
  { title: 'Backend & APIs', desc: 'Laravel, Django and Node services that stay fast under real traffic.' },
  { title: 'Automation', desc: 'Spreadsheet and copy-paste work, turned into pipelines that run themselves.' },
  { title: 'AI integration', desc: 'LLMs wired into real workflows, with guardrails, not demos.' },
  { title: 'Payments', desc: 'Checkout, subscriptions and payouts that reconcile to the cent.' },
  { title: 'Application security', desc: 'Logins, permissions, inputs and AI features, checked the way an attacker would.' },
];

export const steps = [
  { title: 'A free call', desc: "Show me the manual work. I'll tell you honestly if I can fix it." },
  { title: 'Plan & quote', desc: 'A short written plan: scope, timeline, fixed price.' },
  { title: 'Build & hand off', desc: 'Shipped, documented, yours. No lock-in.' },
];
