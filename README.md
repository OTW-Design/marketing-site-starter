# Megaphone — marketing site starter

A Next.js 16 (App Router) marketing site with Tailwind CSS v4, shadcn/ui, complete SEO
plumbing, seven reorderable sections, and a Playwright QA suite. The brand mark is the
lucide **megaphone** icon, reused across the header, sections, favicon and Open Graph image.

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` / `npm run start` | Production build and serve |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:e2e` | Production build, then the Playwright suite |
| `npm run test:e2e:ui` | Same, in the Playwright UI runner |
| `npm run qa` | lint + typecheck + e2e — what CI runs |

## Structure

```
src/
  app/
    layout.tsx            root metadata, header/footer shell, JSON-LD
    page.tsx              section composition
    icon.tsx              megaphone favicon (next/og)
    opengraph-image.tsx   1200x630 social card
    twitter-image.tsx     same card for Twitter/X
    robots.ts             robots.txt
    sitemap.ts            sitemap.xml
  components/
    sections/             hero, logos, features, testimonials, pricing, faq, cta
    seo/json-ld.tsx       Organization, WebSite and FAQPage structured data
    site-header.tsx       sticky nav + mobile sheet
    site-footer.tsx       link groups
    section.tsx           shared section shell and heading
    logo.tsx              megaphone brand mark
    megaphone-glyph.tsx   raw SVG for next/og routes (Satori can't run lucide)
    ui/                   shadcn/ui primitives (yours to edit)
  lib/site.ts             single source of truth for name, nav, copy, URL
tests/e2e/                Playwright specs: home, seo, a11y
```

## Editing the site

- **Copy, nav, footer, social handle** → [src/lib/site.ts](src/lib/site.ts)
- **Colours, radius, typography** → design tokens in [src/app/globals.css](src/app/globals.css)
- **Which sections appear, and in what order** → [src/app/page.tsx](src/app/page.tsx)

Every section is an isolated server component; delete one and nothing else breaks.

## SEO

`metadataBase` comes from `NEXT_PUBLIC_SITE_URL`, so set it before deploying or canonical
URLs and social images will point at `example.com`. Title template, description, Open Graph,
Twitter cards, robots directives, sitemap, and JSON-LD for Organization / WebSite / FAQPage
are all generated — the FAQ structured data is derived from the same array that renders the
accordion, so the two cannot drift.

## QA

`tests/e2e` runs against a production build in both a desktop and a mobile project:

- **home.spec.ts** — one `h1`, every section present, FAQ expands, form is labelled and
  validated, no dangling in-page anchors.
- **seo.spec.ts** — title/description/canonical/OG/Twitter tags, all three JSON-LD blocks,
  `robots.txt` and `sitemap.xml` served, `/icon`, `/opengraph-image`, `/twitter-image`
  render as PNGs.
- **a11y.spec.ts** — landmarks, working skip link, accessible names on icon-only controls,
  mobile menu, no horizontal overflow.

CI runs the same commands in [.github/workflows/qa.yml](.github/workflows/qa.yml).

## Claude Code skills

`.claude/skills/` vendors skills from eight upstream repositories (design, branding,
animation, Playwright, and Anthropic's own skill set). See
[.claude/skills/README.md](.claude/skills/README.md) for the provenance table.
