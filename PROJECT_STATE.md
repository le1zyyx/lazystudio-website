# PROJECT_STATE

Lightweight, Git-tracked project memory. Read this with `AGENTS.md` at the start of
any session. `AGENTS.md` is the source of truth for rules; this file records current
decisions, approved settings, and open work. Keep it under ~150 lines.

Last updated: 2026-12-03

## Status

Prototype complete. Visual, structural, SEO, and security baseline verified; remaining items are external integrations and pre-launch reviews.

## Approved settings

| Item | Value |
| --- | --- |
| Brand | `LazyStudio` |
| Contact email | `admin@lazystudio.com` |
| Production origin | `https://lazystudio.dev` (configured in `astro.config.mjs`) |
| Accent (dark) | `#10B981` emerald |
| Accent (light) | `#059669`, text/link strong `#047857` |
| Locales | Ukrainian default at `/`, English at `/en/` |
| Legal routes | `/privacy`, `/terms`, `/en/privacy`, `/en/terms` |
| Theme default | Dark, persisted in `localStorage` key `theme` |
| Logo mark | `public/eagle-ref.jpeg` embedded in `Logo.astro` via `<img>` with theme blend modes (`screen` dark, `invert+multiply` light); `favicon.svg` keeps monochrome SVG mark |
| Lead form | `name`, `contact`, `service`, `message` + honeypot `website_url` |

## Architecture decisions

- Astro static output, no adapter. Cloudflare Pages serves `dist/`.
- No client UI framework and no `client:*` directives. Interactivity is small vanilla
  TypeScript in scoped `<script>` blocks.
- Tailwind CSS v4 through `@tailwindcss/vite`; semantic tokens are defined once in
  `src/styles/global.css` and mapped with `@theme inline`.
- Dark palette: `#09090B` canvas, `#111113` surfaces, `#27272A` borders,
  `#F4F4F5` text, `#A1A1AA` muted.
- Light palette: pure `#FFFFFF` canvas, `#F8FAFC` elevated surfaces, `#E2E8F0`
  borders, `#09090B` headings, `#334155` body.
- All copy lives in `src/i18n/`; Ukrainian is the source and English mirrors the key
  set through `SiteContent`.
- Security posture: strict CSP with external scripts/styles only, `_headers` on
  Cloudflare, honeypot + client validation, no secrets in `src/` or `public/`.
- Sections on the home page: Hero, Services, Process, Tech Stack, Contact.
- Section anchors use `scroll-mt-16` with `py-16 md:py-20` so the sticky header never
  covers the heading.
- Tech stack is a 3-row grid of 12 brands, languages first (Frontend: TypeScript, React, Next.js, Astro / Backend: JavaScript, Python, FastAPI, Django / Data & Infra: PostgreSQL, MySQL, Docker, Cloudflare) with monochrome simple-icons inline SVG.
- Legal pages use a two-column layout with a sticky table of contents, numbered
  sections, effective date, and controller details.
- Technical SEO (P0, shipped 2026-12-02): JSON-LD in `BaseLayout.astro` — `Organization`
  + `ProfessionalService` (Kyiv, Ukraine; areaServed: Ukraine + GeoCircle Worldwide;
  contactPoint `admin@lazystudio.com`) and `WebSite` (`inLanguage: uk-UA, en-US`) with
  `ItemList`/`Service` (5 service blocks) on the home route (both locales). Legal pages
  keep the `WebPage` block. OpenGraph/Twitter cards complete with 1200x630 image
  (`public/og-image.png`). Sitemap kept as a hand-written `public/sitemap.xml` with
  `hreflang` alternates (no `@astrojs/sitemap` dependency added).

## Current files of record

- `AGENTS.md` — hard rules, constraints, definition of done.
- `PROJECT_STATE.md` — this file: decisions, settings, pending work.
- `src/styles/global.css` — design tokens and shared component classes.
- `src/i18n/ui.ts` — UA/EN UI copy and service data.
- `src/i18n/legal.ts` — UA/EN privacy policy and terms content.
- `src/lib/tech.ts` — technology list and monochrome brand icons.
- `src/lib/validation.ts` — pure form validators and sanitizers.
- `public/_headers` — Cloudflare security headers.
- `public/favicon.svg` — monochrome geometric origami eagle mark, dark/light via media query.
- `dist/` — build output; never edit by hand.

## Pending tasks

- [ ] Wire the lead form to the Telegram + email webhook. Keep credentials server-side
      in Cloudflare environment variables; never in client code.
- [ ] Replace the placeholder phone number in `src/consts.ts` with the real one, or
      remove the phone row from the footer.
- [x] Brand mark in header: `public/eagle-ref.jpeg` embedded directly in `Logo.astro` (`<img>`), black background masked via CSS blend modes for dark/light themes; `favicon.svg` retains monochrome SVG mark.
- [x] Tech stack reordered languages-first; Docker icon replaced with a clean, guaranteed-solid SVG (9 `<rect>` containers + 1 whale-body `<path>`, `viewBox="0 0 24 24"`, `fill="currentColor" stroke="none"`) rendered via `TechStack.astro`/`tech.ts` content support.
- [x] Hero right card replaced with interactive `Live Page Audit` hybrid widget (Overview/SEO/Security tabs, real browser timing readout, 350ms re-scan animation, UA/EN, dark/light, CSP-safe bundled script).
- [x] Release verification pass: `og-image.png`, `sitemap.xml`, JSON-LD Schema.org, and `public/_headers` reviewed; `npx astro check` and `npm run build` pass with 0 errors.
- [x] Content polish pass: footer social buttons compacted, Telegram Ads added to paid acquisition, form placeholders formalized, em/en dashes replaced with hyphens in `src/` copy.
- [x] Linguistic audit pass: UA Orthography 2019 fixes, geography/tagline/CTA/consent copy updates, Russianism and hyphen cleanup, EN mirrors verified.
- [ ] Have the Ukrainian and English Privacy Policy and Terms of Use reviewed by a Ukrainian lawyer before launch.
- [ ] Finish the SEO P1/P2 backlog from the technical SEO audit: optional breadcrumbs on legal pages, real Core Web Vitals / Lighthouse verification before launch.
- [ ] Resolve remaining social links: Telegram is live at `https://t.me/l2zyy`; LinkedIn and Instagram remain placeholders until real URLs are confirmed.
- [ ] Run the security audit on a Cloudflare preview deployment (headers and exposure checks cannot be validated by `astro dev`).
- [ ] Decide whether privacy-friendly analytics are needed; if yes, update the CSP and privacy policy first.
- [ ] Confirm the production domain and update `site`/canonicals if it changes.

## Session protocol

1. Read `AGENTS.md` and this file.
2. Check `git status` before editing; preserve unrelated work.
3. Update the decisions or pending tasks here when architecture or approved settings
   change.
4. Never duplicate the full rule set from `AGENTS.md` in this file.
