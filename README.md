# sanfor2004.com

Personal site and portfolio of **Ahmed Abdelaziz Hanafy (Sanfor)**, a software engineer (full stack, application security, AI security) based in Alexandria, Egypt. Live at [sanfor2004.com](https://sanfor2004.com).

Built with Astro 7, Tailwind CSS v4 and a few React islands. Static output, hosted on GitHub Pages.

## Design in one line

Warm paper, black ink, one orange pen. Art is soft; UI is sharp and quiet. Every colour, type size, spacing and grid lives as a token in `src/styles/global.css`.

## Quick start

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev        # http://localhost:4321 (draft articles are visible here)
npm run preview    # serve the production build locally
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Astro dev server |
| `npm run build` | `astro check` (types) + production build into `dist/` |
| `npm run check:tokens` | Fails on arbitrary Tailwind values, inline `style=` or raw hex outside `global.css` |
| `npm run check:seo` | Checks built pages: titles ≤ 60 chars, descriptions 120–160, no duplicates |
| `npm run verify` | Token check, build, then SEO check. Must pass with zero errors before any change ships |

## Project structure

```
src/
  styles/global.css        tokens (@theme), base styles, named grid utilities
  data/                    site.ts (nav, links, stats, services), projects.ts,
                           case-studies.ts, articles.ts, redirects.mjs
  content/articles/        Markdown articles (files starting with _ are ignored)
  layouts/BaseLayout.astro head/SEO, Cal.com loader, navbar, footer, sticky CTA
  components/
    ui/                    primitives: Button, Eyebrow, Tag, Mark, ...
    layout/                Navbar, Footer, CtaBand, StickyCta, CalBooking, Analytics
    sections/              Hero, Stats, Story, ServiceRow, CaseStudy, ErpServices, ...
    islands/               React: DecryptedWord
  pages/                   index, about, art, contact, links, 404,
                           projects/, services/, blog/, rss.xml, llms.txt
public/                    images, og share images, CNAME, robots.txt, favicons
scripts/                   check-tokens.mjs, check-seo.mjs
docs/                      status.md (session log), decisions
```

Pages only compose components and data. Content lives in `src/data/*.ts` and `src/content/articles/*.md`.

## Common tasks

**Add an article.** Copy `src/content/articles/_template.md`, rename it, and fill in the frontmatter. Give it a `seoTitle` (main search term first, 60 chars max) and a 140–155 character description. Add a `<name>.jpg` next to the cover `<name>.webp` so the social share image works. Set `draft: true` to hide it from production.

**Add a case study.** Add a `CaseStudy` object to `src/data/case-studies.ts` and a page at `src/pages/projects/<slug>.astro`. Empty fields hide their blocks, so no placeholder text ships.

**Add a booking link.** Point it at `site.bookCall` and give the `Button` a `cta="..."` label. Links to the booking URL open the Cal.com popup, and the label is sent to GA4.

**Need a new grid or colour?** Add a token or an `@utility` in `src/styles/global.css`. Don't use arbitrary values in components.

## Conventions

- Tokens only: no `p-[13px]`, no inline styles, no raw hex in components.
- Borders, not shadows. Square corners (radius only on tags and the status dot).
- Syne for headings and numbers, Sora for body text. No other fonts.
- Orange is a fill with ink text (`bg-primary`) or `text-primary-text`. One orange moment per section.
- Motion is limited to a short list and always respects `prefers-reduced-motion`.

The full rules, the file map and the decisions log are in [AGENTS.md](AGENTS.md). Recent work is logged in [docs/status.md](docs/status.md).

## Integrations

- **Cal.com** for booking (popup on every page, inline calendar on `/contact/`), themed from the site tokens in `CalBooking.astro`.
- **Google Analytics 4** in production builds only (`site.gaId`). There is no consent banner.
- **RSS** at `/rss.xml`, **sitemap** via `@astrojs/sitemap`, and `llms.txt` / `llms-full.txt` for AI crawlers.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages. In the repo settings, Pages → Source must be **GitHub Actions**. `public/CNAME` keeps the custom domain `sanfor2004.com`.

Old URLs (`/articles`, old `/blog` tags, `/learning/patterns`, `/tags`, old `/projects/<slug>`) redirect through `src/data/redirects.mjs`.

## Working with Claude Code

Start each session with "Read AGENTS.md first." It is the single source of truth for rules, frozen components and decisions.

## Contact

[contact@sanfor2004.com](mailto:contact@sanfor2004.com) · [Book a free call](https://cal.com/sanfor2004/free-call) · [GitHub](https://github.com/sanfor2004) · [LinkedIn](https://linkedin.com/in/sanfor2004)
