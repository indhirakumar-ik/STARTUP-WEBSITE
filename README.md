# JEPKET — software studio website

A responsive, accessible marketing site for **JEPKET**, a software studio working across web,
applications, SaaS, and digital marketing. Built with Vite, React, and TypeScript.

The site uses a dark navy base with electric blue and violet accents, Sora for display type and
Manrope for body copy, and a pinned scroll story for the four-stage process on desktop.

## Stack

- Vite 6 + React 19 + TypeScript
- Local, self-hosted variable fonts via `@fontsource-variable`
- No UI framework, analytics, tracking, or third-party embeds
- Multi-page static output: homepage plus real `privacy.html` and `terms.html` pages

## Setup

Requires Node 20+.

```bash
npm install
npm run dev
```

Vite prints the local URL (usually `http://localhost:5173`).

## Scripts

```bash
npm run dev      # local development
npm run lint     # ESLint, zero warnings allowed
npm run build    # type-check and build to dist/
npm run preview  # serve the production build locally
```

## Editing content

Most public copy lives in one typed module:

- **`src/data/jepket.ts`** — navigation, hero, contact details, services, sample work concepts,
  process steps, principles, and the starter legal copy.
- **`src/types/jepket.ts`** — shapes for that content.

Other places to edit:

- **`src/styles/tokens.css`** — colours, gradients, type scale, radii, spacing tokens.
- **`src/styles/global.css`** — base elements, layout primitives, buttons, reveal animation.
- **`src/styles/components.css`** — header, hero, cards, process stage, dialog, footer.
- **`src/legal/LegalPage.tsx` / `src/legal/legal.css`** — layout for the Privacy and Terms pages.
- **`index.html`** — page title, description, Open Graph/Twitter metadata, structured data.
- **`privacy.html` / `terms.html`** — entry points for the legal pages.

### Placeholders to replace before launch

1. **Contact email** — `hello@jepket.example` in `src/data/jepket.ts` is a reserved demo address.
   It is wired into the visible address and prefilled `mailto:` links. Replace it with the real
   inbox and update `emailNote`. The footer currently labels it “Demo inbox — replace before
   launch.”
2. **Legal copy** — the Privacy and Terms pages contain clearly marked starter text, are set to
   `noindex`, and are **not** reviewed legal advice. Replace both before publishing. The starter
   copy states that the site has no contact form, analytics, advertising pixels, or third-party
   embeds; update it if that changes.
3. **Canonical URL / domain** — add a canonical link and absolute Open Graph URL once the final
   domain is known. `index.html` currently references `/og-cover.jpg` relatively.
4. **Sample work** — the three Selected Work items are illustrative concepts, not client projects.
   They are labelled as such on the cards, in the detail dialogs, and in the footer. If real case
   studies replace them, only publish claims and outcomes that can be verified, and remove the
   sample-concept labels.
5. **Social or company details** — no address, social profiles, awards, testimonials, pricing, or
   client names are invented. Add only verified information.

## Motion and accessibility

- Scroll reveals use a shared `Reveal` component with staggered delays; no content is delayed
  from reading or clicking, and reduced-motion preferences disable transforms and smooth scroll.
- The hero backdrop uses a small, transform-only parallax on wide screens.
- The process story uses a sticky visual stage beside the four steps on desktop. It does **not**
  hijack scrolling; on tablet/mobile, or with reduced motion, the stage is replaced by vertical
  step cards with inline visuals.
- Sample work opens in a native `<dialog>` with focus management, Escape-to-close, backdrop
  dismissal, and scroll restoration to the trigger.
- The mobile menu traps focus, closes on Escape or link selection, locks background scroll, and
  restores focus to the toggle.
- Includes a skip link, semantic landmarks, visible focus styles, descriptive alt text, and an
  `aria-current` process rail.

## Images and asset pipeline

- `art-source/` holds editable SVG artwork plus the supplied hero source image
  (`hero-atmosphere-source.avif`).
- `scripts/generate-art.mjs` renders the service and work SVGs to 1200×900 WebP files in
  `public/images/` and writes the 1200×630 Open Graph cover (`public/og-cover.jpg`).
- Hero backgrounds in `public/images/` are pre-blurred and colour-graded AVIF/WebP derivatives at
  1920w and 960w, so the homepage does not blur a full-screen element at runtime. The source is
  retained for future edits.

Regenerate the illustration set (requires the `sharp` dev dependency):

```bash
node scripts/generate-art.mjs
```

## Build and deployment

`npm run build` type-checks the project and writes a fully static site to `dist/`, including
`index.html`, `privacy.html`, and `terms.html`.

- **Vercel / Netlify:** build with `npm run build`, publish `dist/`.
- **GitHub Pages or other subpath hosting:** set `base: '/repo-name/'` in `vite.config.ts`.
  Internal asset and legal-page links go through `withBase()` in `src/lib/paths.ts`.

No deployment is configured or performed automatically.

## Content integrity

The site deliberately avoids fabricated proof. It contains no invented clients, testimonials,
awards, performance results, pricing, addresses, or contact details. Work is presented as sample
concepts. Keep that distinction intact unless verified material replaces it.
