# AGENTS.md — rules for Claude Code on sanfor2004.com

Read this whole file before every task. It is the single source of truth.

## About the owner (as of 2026-10-10)
- **Ahmed Abdelaziz Hanafy**, known as **Sanfor** (handle `sanfor2004`). Alexandria, Egypt.
- Positioning everywhere: "Software Engineer (Full Stack, Application Security, AI Security)" (`site.role`). Site tagline: "Software & security engineer". Never claim security client work that has not happened.
- Goal: freelance clients now.
- Booking: https://cal.com/sanfor2004/free-call (Cal.com) everywhere. Calendly is retired: never use calendly.com.
- Email: contact@sanfor2004.com (business, the only one on the site). Personal 2004.sanfor@gmail.com stays off the site.
- Proof points, never inflate: at Skylimit LLC (2022 – 2026) built a lead-gen/loan platform from scratch: 5.4M+ leads, 53,000+ orders, $1.35M+ payments processed; Twilio/Plivo/Stripe handling 339,000+ messages and calls a month.
- Profiles: LinkedIn linkedin.com/in/sanfor2004 · GitHub github.com/sanfor2004 · Upwork upwork.com/freelancers/~0108502d49f0acdd84 · Contra contra.com/sanfor2004 · X x.com/Sanfor2004_ · Instagram instagram.com/sanfor2004.official · DEV dev.to/sanfor2004 · Medium medium.com/@Sanfor2004. Kick (kick.com/sanfor2004-official), Twitch (twitch.tv/sanfor2004_official) and the Discord invite are on /links/ (owner's decision, 2027-01-01); the peach navbar button "All my links" opens that page. Facebook stays off /links/ unless the owner says otherwise.
- Updated to this positioning (2026-10-10): GitHub README, LinkedIn (About, Featured with the Cal card, Skylimit fix), Upwork (title, overview, skills, $30/h), Medium (About), Contra (headline, bio). Contra social links don't save after reload (likely their bug).
- Platform rules: Upwork profile has no contact info or off-platform links (Upwork bans them); Contra headline max 60 chars.
- Still to audit: Wellfound, Product Hunt, Indie Hackers, Stack Overflow, TryHackMe, NeetCode (rename from CoolPikachu138), YouTube, Behance, Dribbble, Twitch, Kick, X, Instagram, Threads, Facebook, Bluesky, Reddit, DEV.

## The design system
The live reference is the Sanfor2004 design system (Claude artifact). In code, the system IS:
- `src/styles/global.css` — every token (colors, type, spacing, radius, widths) in `@theme`, plus named grid utilities.
- `src/components/ui/*` — Button, Eyebrow, Tag, Placeholder, FigureCaption, Mark, ArrowUpRight, GradientBand.
- One-line summary: warm paper, black ink, one orange pen. Art is soft; UI is sharp and quiet.

## Hard rules
1. **Tokens only.** No arbitrary Tailwind values (`p-[13px]`, `text-[#fff]`, `grid-cols-[...]`), no inline `style=`, no raw hex outside `global.css`. Need a new grid? Add an `@utility` in `global.css`. `npm run check:tokens` enforces this.
2. **One component per task.** Never restyle a component listed under FROZEN unless told "unfreeze X".
3. **Pages only compose components and data.** Content lives in `src/data/*.ts` and `src/content/articles/*.md`.
4. **Borders, not shadows. Lines, not cards.** No box-shadows, no rounded cards, square corners everywhere (radius only on tags and the status dot).
5. **Orange:** `bg-primary` fills (with `text-ink`), `text-primary-text` when orange is text. Never white on orange, never `text-primary` on paper. One orange moment per section.
6. **Type:** Syne (`font-display`) for headings/numbers/wordmark, Sora (`font-body`) for everything read. No other fonts.
7. **Icons:** only `ArrowUpRight` (Lucide, stroke 1.5), the menu icon, the open `Book` next to "Blog" in the top bar, and the site logos on /links/ (`data/link-icons.ts`, one colour). No emoji, no decorative icons.
8. **Motion:** only GradientBand (hero, CSS drift), DecryptedWord, the story crossfade, rough-notation marks and the mobile sticky CTA. All respect `prefers-reduced-motion`. No WebGL backgrounds (see decisions log).
9. If a request conflicts with these rules, STOP and ask.

## Verify loop (every task)
`npm run verify` → token check + `astro check` + build + SEO check (`scripts/check-seo.mjs`: titles ≤ 60, descriptions 120–160, no duplicates) must pass with zero errors. Then list every file you changed.

## File map
```
src/styles/global.css          tokens + base + named grids
src/data/site.ts               nav, links, figures (paintings), stats, services, steps
src/data/projects.ts           Work page list
src/data/apps.ts               facts for the /applications/ pages (version, download link)
src/data/case-studies.ts       client case studies (CaseStudy objects; empty fields = hidden blocks)
src/data/articles.ts           reading time + date helpers
src/content/articles/*.md      articles (files starting with _ are ignored; _template.md)
src/layouts/BaseLayout.astro   head/SEO, Cal.com loader, frame, navbar, CTA band, footer, mobile sticky CTA
src/components/ui/             primitives
src/components/layout/         Navbar, Footer, CtaBand, StickyCta, CalBooking, Analytics
src/components/sections/       Hero, Stats, Story, ServiceRow, Step, CaseStudy
src/components/islands/        React: DecryptedWord
src/pages/                     index, about, projects/, projects/skylimit, applications/, blog/, blog/[...slug] (articles/ only forwards old links to blog/), art, contact, links, 404
public/images/                 fig-01 … fig-05 paintings (WebP)
```

## FROZEN components
(Add a component here once Ahmed approves it. Example: `- Button — frozen 2026-10-05`)

## Open placeholders
None. Owner decided (2026-10-08) that case-study screenshots/quotes and art medium/year aren't needed.
Search the repo for `<Placeholder`, `TODO` before adding new ones. Draft articles (`draft: true`) are listed in docs/status.md.

## Decisions log
- 2026-10: Light mode "Paper & Ink"; Astro + Tailwind v4 + React islands; GitHub Pages with custom domain sanfor2004.com (no base path).
- 2026-10: Home = hero, stats, scroll story with 4 paintings (sticky right column on desktop, pinned strip on phone), story ends on its own CTA.
- 2026-10: Contrast fixes: muted #5e5a52, primary-text #a33a08.
- 2026-10-06: **Gradient Waves removed** from the hero (with `ogl`, the `ember` token, and the dark-panel experiment). On a light page the effect only reads as a soft haze; it needs a dark ground to show its layered hills, and in Firefox it showed as a flat gradient. Hero is plain paper again.
- 2026-10-06: **Launched from `main`** (the only branch; GitHub Pages deploys on push to main). Old live-site URLs (/blog, /learning/patterns, /tags, old /projects/<slug>) redirect via `src/data/redirects.mjs`, a snapshot that never needs new entries. RSS at /rss.xml; sitemap via @astrojs/sitemap.
- 2026-10-07: **Newsletter signup removed** (Subscribe section on /articles/ and every article): no email service behind it, so the form did nothing. Readers can follow via RSS (/rss.xml). Add a section back only together with a real provider.
- 2026-10-08: **Article share images**: og:image uses a 1200px JPG (or PNG for SVG covers) saved next to each cover; pages keep the WebP. New covers: add `<name>.jpg` beside `<name>.webp` or the share image falls back to the WebP. Job-pipeline article moved Systems → Backend so the Backend filter shows.
- 2026-10-08: **Case study template** (`sections/CaseStudy.astro` + `data/case-studies.ts`). One page file per client study (`pages/projects/<slug>.astro`), no dynamic route over `content/projects/`; open source stays as list rows → GitHub. Empty blocks are hidden and the section numbers close up, so no placeholder text ships.
- 2026-10-08: **GA4 re-wired** (`G-7B8D7CCSRQ`, the old site's property; `site.gaId`, not an env var). `layout/Analytics.astro`, production builds only. **No consent banner** (owner's decision, same as the old site; not GDPR-compliant for EU/UK visitors). Events: `book_call_click` and `book_call_booked`, param `cta_location` = the link's `data-cta` (`Button cta="..."`). Every new booking link must get a `cta` label.
- 2026-10-08: **Calendly → Cal.com** (`site.bookCall` = cal.com/sanfor2004/free-call). `layout/CalBooking.astro` loads the embed on every page, themes it from our tokens at runtime (paper, ink, orange fill with ink text, hairlines, radius 0) and opens every link to `site.bookCall` as a popup (own click handler: Cal's `data-cal-link` didn't cancel `target=_blank`). /contact/ has the inline calendar; no sticky bar there. The popup's open/close animation and the "Cal.com" mark are Cal's, outside our motion/branding rules.
- 2026-10-08: **Contact form removed** (it posted to `#`). Web3Forms was wired and tested, then dropped by the owner. /contact/ = Cal.com inline calendar (primary) + direct links. Add a form back only together with a real endpoint. Public email is now contact@sanfor2004.com everywhere (`site.email`).
- 2026-11-05: **Search titles/descriptions** (Search Console: avg position 8.6, CTR 0.6%). `<title>` = page `seoTitle` as written, else `title — Sanfor2004` only when that fits in 60 chars, else `title` alone; og:title and breadcrumbs keep the human title. Articles carry `seoTitle` (main search term first, ≤ 60) and a 140–155 char description that says what the reader gets. `npm run verify` runs `check:seo` on dist/.
- 2026-10-06: React Bits **Side Rays** tried and removed (with `ogl`): like Gradient Waves, a light-on-dark WebGL effect that reads as a grey veil on paper. Replaced by our own **GradientBand** (`ui/GradientBand.astro`): light peach/orange linear gradient rising from the bottom of the hero's left column, slowly drifting sideways. Pure CSS, tokens only, still under reduced motion. Hero text stays muted/graphite (≥5.4:1 measured over it).
- 2026-12-30: **Applications menu** (`appMenu` in `site.ts`): items with an `image` show it on the right side of the menu while hovered or focused. Pictures: 800×500 WebP in `public/images/apps/`. Every top menu ends with the booking line (`about_menu`, `services_menu`, `applications_menu`). Download buttons sit in `[data-download]` and send the GA4 event `app_download`.
- 2027-01-01: **Darker sides** (owner's request): the page frame (max 1280px) stays `paper`; the area left and right of it on wider screens is the new `surround` token. Content never sits on `surround`.
- 2027-01-01: **Applications menu, right side** (owner's request): the picture goes edge to edge and fades into the panel, with the title, `about` text and `tags` under it. It opens on the first app, never empty. New app: fill `image`, `about` (about 170 characters) and `tags` in `appMenu`.
- 2027-01-01: **Tags are filled** (owner's request, no more outlines): `Tag` is black with paper text, `quiet` is peach with ink text (long lists), `accent` is orange with ink text (one tag that stands out, like "Community").
- 2027-01-01: **Articles is now called Blog** (owner's request) and has its own place in the top bar instead of Links; it left the About menu. Only the name changed: addresses stay /articles/..., and /blog/ already redirects there.
- 2027-01-01: **Logos on /links/** (owner's request): every row starts with the logo of its website, in the text colour. On hover or focus the row fills with that website's own colour (`.link-row` in `global.css`), not orange. New link: add its `data-brand` line there.
- 2027-01-01: **Hero headline** is "I build secure software that runs your business." (owner's pick). Home service rows open their own /services/ page (`href` in `services`).
- 2027-01-01: **Custom cursor** (owner's request): black arrow, orange pencil on links and buttons. CSS only, no script (end of `global.css`, pictures in `public/assets/cursor/`).
- 2027-01-01: **Blog page** (owner's request, the old list felt compressed): his choice: topic buttons over one big raised white card (`ui/PostFeature`, on the brand `ui/Ribbon`) that shows the newest post of the chosen topic, in the spirit of Stripe's blog; under it every post as calm picture cards (`ui/PostCard`) with one black topic button on the left (it opens a drop-down with every topic and its number of posts; a row of filters was too much) and the search on the right, in the spirit of Linear's. The 23 patterns have their own section, grouped by the "(Creational/Structural/Behavioral Pattern)" end of the title. Cards use a small cover in `public/images/writing/thumbs/<slug>.webp` (800×450); without one the full cover loads, so add it with each new post.
- 2027-01-01: **Blog page, top and big card** (owner's request): no big headline; the h1 is the small word "Blog" over one line that says what it is about. The topic buttons are labelled "Latest post in", and the card always shows the newest post (All or that topic); `featured` is no longer used there. The cover (the full one, not the thumbnail) fills the card with 8px of white around it and fades to white under the text. With a mouse the card leans towards the pointer with a soft light on it, no glow around it (`ui/PostFeature`, off with reduced motion). Hover effects for the small cards come later: wait for the owner's example.
- 2027-01-02: **Applications** (owner's idea, in the spirit of the Microsoft Store and Netflix): /applications/ shows every app as a banner (`ui/AppTile`), and each app has its own page (`sections/AppPage`): the app's picture under its own colour (`[data-app]` and `app-veil` in `global.css`), name, GitHub stars, download and source buttons, screenshots, what it does, three steps, and on the right who made it, the facts and the other apps. All text is in `data/store.ts`. Stars, people and last change are read from GitHub while the site builds (`data/github.ts`, with saved numbers as a backup); the deploy workflow also runs once a day. No ratings: we have none, so we show none. The menu opens these pages, not GitHub.
- 2027-01-02: **The blog lives at /blog/** (owner's request; this replaces the "addresses stay /articles/" rule). `pages/articles/` only forwards every old address to the same post under /blog/; keep it, Google and shared links still use it. The old site's redirects (`data/redirects.mjs`) go straight to /blog/. The post files stay in `src/content/articles/`.
- 2027-01-02: **Lines between posts** (owner's request): across between rows and vertical between cards, never touching: `post-rows` in `global.css`, on every grid of post cards.
- 2027-01-02: **The blog ribbon moves** (owner's request): a slow wave runs through `ui/Ribbon`, drawn by its own small script (no library). Still under reduced motion, off the screen and in a hidden tab.
- 2027-01-02: **Applications menu, right side** (owner's request; replaces the 2026-12-30 and 2027-01-01 looks): it is a small copy of the top of the app page: the app's picture under its own colour, icon, name, category and stars from `data/store.ts`, with the `about` text and `tags` of `appMenu`. No separate menu pictures any more.
- 2027-01-02: **App pages, top part** (owner's request): the app's picture melts into a dark fog of its colour (`.fog` and `.scene` in `sections/AppPage`) that goes down behind the preview and fades into the paper; never a hard cut. The screenshots box is called "Preview", and under it a bar of the same width shows who made the app (GitHub picture, name, link) with "Help on GitHub". It left the right column.
- 2027-01-02: **Description bar on app pages** (owner's request): full width, under "Made by", with no visible title. It starts with `story` (what the app does, in plain words) and `features` under the text as tags in the app's own colour, then the facts in columns with icons: systems and tools use their own logos (`data/app-icons.ts`). It replaced the "What it does" section and the details list. Version and license show only when the app really has one.
- 2027-01-02: **More apps on app pages** (owner's request): full width at the end of the page, under the questions, tall cards in each app's colour, and a last black card "See more applications". There is no right column any more, and no install steps (owner's wish).
- 2027-01-02: **App page top on phones** (owner's request): the icon stands on top, the name and the rest of the text are under it.
- 2027-01-02: **Blog in the phone menu** (owner's request): a black button, because it opens a page; the big words there are titles of a list. A small open book (`ui/Book.astro`, filled) stands on the right of the word "Blog", on computers and phones; the owner tried a pen and did not like it.
