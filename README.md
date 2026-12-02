# alok-viraj-jha — personal site

A bold, warm single-page personal site for **Alok Viraj Jha** — political & social activist from Jamshedpur, Jharkhand — built with **Next.js 16 (App Router) + TypeScript**, hand-written CSS (no Tailwind), and self-hosted fonts (Fraunces + DM Sans via Fontsource — no runtime Google Fonts dependency).

Fully static (prerendered), responsive, accessible, and deployable to Vercel with zero configuration.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Edit the content

**Everything on the site lives in one file: [`src/content.ts`](src/content.ts).**

- Identity: name, initials, role, location, email, portrait, social links
- Hero copy, marquee ticker items
- About paragraphs, interests and "Quick facts"
- Focus areas (add/remove entries — the grid adapts)
- Beliefs, Journey milestones, Contact copy

The only remaining placeholders are the **e-mail address** and the **LinkedIn / X links** (`href: "#"`).

### Portrait

Drop a photo into `public/` (e.g. `public/portrait.jpg`) and set `portrait: "/portrait.jpg"` in `content.ts`. Leave it empty to show the monogram tile.

### Colours, type, spacing

Design tokens are CSS custom properties at the top of [`src/app/globals.css`](src/app/globals.css) (`--cream`, `--vermilion`, `--marigold`, `--font-display`, …). Change a token → the whole site re-skins.

### SEO

`src/app/layout.tsx` exports the metadata. Update `metadataBase` to the real domain once deployed. A `Person` JSON-LD block is rendered in `src/app/page.tsx`.

## Deploy to Vercel

**Option A — Git import (recommended)**

1. Push this folder to a GitHub / GitLab / Bitbucket repository.
2. On [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects **Next.js**. No env vars, no build settings needed — click **Deploy**.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel           # preview deployment
vercel --prod    # production
```

Every push to the main branch redeploys automatically; other branches get preview URLs.

## Project structure

```
src/
  content.ts            ← all site copy & data (edit this)
  app/
    layout.tsx          ← fonts, metadata, reveal-on-scroll script
    page.tsx            ← section composition + JSON-LD
    globals.css         ← design system
    icon.svg            ← favicon
  components/
    Nav.tsx             ← sticky nav + mobile menu (client)
    Hero.tsx            ← headline, CTA, sticker stack, rotating badge
    Ticker.tsx          ← tilted marquee band
    About.tsx  Focus.tsx  Beliefs.tsx  Journey.tsx  Contact.tsx  Footer.tsx
    CopyButton.tsx      ← copy-email (client)
    Reveal.tsx          ← scroll-reveal wrapper (progressive enhancement)
    SectionHead.tsx
```

## Notes

- The page is prerendered as static content (`○ Static`), so it's fast and cacheable at the edge.
- Reveal-on-scroll never hides content if JavaScript is unavailable, and runs independently of React hydration.
- Honours `prefers-reduced-motion`.
