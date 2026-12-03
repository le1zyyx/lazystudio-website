# PROJECT_STATE

Lightweight, Git-tracked project memory. Read this with `AGENTS.md` at the start of
any session. `AGENTS.md` is the source of truth for rules; this file records current
decisions, approved settings, and open work. Keep it under ~150 lines.

Last updated: 2026-12-03

## Status

Prototype complete. The public site, the `/admin` leads CRM demo, visual/structural
SEO, and the security baseline are verified. Remaining work is external integrations,
real credentials, and pre-launch reviews.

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
| Admin route | `/admin` (single page, UA/EN toggle, `noindex, nofollow`) |
| Theme default | Dark, persisted in `localStorage` key `theme` |
| Logo mark | `public/eagle-ref.jpeg` embedded in `Logo.astro` via `<img>` with theme blend modes (`screen` dark, `invert+multiply` light); `public/favicon.svg` is a monochrome layered mark with dark/light media queries |
| Lead form | `name`, `contact`, `service`, `message` + honeypot `website_url` |
| Lead store | `localStorage` key `lazystudio_leads_v1` (shared by the form and `/admin`) |
| Admin availability | `localStorage` key `lazystudio_availability_v1` |
| Admin session | `sessionStorage` key `lazystudio_admin_session_v1`; login verifies a SHA-256 digest in `src/lib/admin-auth.ts` |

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
- `/admin` is a standalone static page (no `BaseLayout`, no public nav) with its own
  language and theme toggles. It renders a login gate, KPI cards, availability switch,
  searchable/filterable lead list, status selector, seed data, and CSV export.
- Admin auth is a client-side demo gate: the password is checked against a SHA-256
  digest with Web Crypto (`crypto.subtle.digest`), never stored in plain text, with a
  3-attempt / 30-second cooldown. The demo button intentionally bypasses the password
  for portfolio reviewers. This is not server-side security.
- All lead fields are rendered with `textContent`/`createElement` only; CSV exports
  neutralise spreadsheet formulas. The store validates and normalises everything read
  from `localStorage`, deduplicates by id, and caps the list at 500 newest entries.
  Demo seed records use role labels, not personal names.
- The Privacy Policy discloses every `localStorage` key used by the site, including
  the lead store and the admin demo session, and states that form data stays on the
  visitor's device until server-side delivery is connected.
- Contact form submissions persist locally so `/admin` shows incoming requests
  immediately; storage failures surface a localized error instead of a false success.
  The Telegram/email webhook remains a server-side TODO.
- `/admin` is isolated from search: `noindex, nofollow` meta, `Disallow: /admin`,
  `X-Robots-Tag` (both `/admin` and `/admin/*`), `Cache-Control: no-store`, and
  absence from `sitemap.xml`.
- The placeholder phone number was removed from the contact section and footer until a
  real number is available; email and Telegram remain the public contact channels.

## Current files of record

- `AGENTS.md` — hard rules, constraints, definition of done.
- `PROJECT_STATE.md` — this file: decisions, settings, pending work.
- `src/styles/global.css` — design tokens and shared component classes.
- `src/i18n/ui.ts` — UA/EN UI copy and service data.
- `src/i18n/legal.ts` — UA/EN privacy policy and terms content.
- `src/lib/tech.ts` — technology list and monochrome brand icons.
- `src/lib/validation.ts` — pure form validators and sanitizers.
- `src/lib/leads.ts` — lead types, local store, demo leads, CSV export.
- `src/lib/admin-auth.ts` — SHA-256 digest and constant-time comparison.
- `src/pages/admin.astro` — noindex admin shell.
- `src/components/AdminDashboard.astro` — auth gate and leads CRM UI.
- `src/components/AdminControls.astro` — UA/EN and theme controls.
- `public/_headers` — Cloudflare security headers and admin no-store.
- `public/favicon.svg` — monochrome geometric mark, dark/light via media query.
- `dist/` — build output; never edit by hand.

## Admin demo

Open `/admin` and click **Демо-вхід (для перегляду) / Demo Access**. No password is
needed for the demo session. Use **Seed demo leads** to populate four samples, switch
between UA/EN and dark/light, change statuses, search/filter, and export CSV. Leads
submitted through the site form appear in the same local store.

The password form is a client-side Web Crypto demo only. Replace the digest in
`src/lib/admin-auth.ts` to rotate it; never commit a plain-text password. If this panel
ever holds real data, move authentication to a server-side boundary (Cloudflare Access
or a Pages Function).

## Pending tasks

- [ ] Wire the lead form to the Telegram + email webhook. Keep credentials server-side
      in Cloudflare environment variables; never in client code. `localStorage` is the
      interim demo path.
- [x] Remove the placeholder phone number from `Contact.astro` and `Footer.astro`;
      email and Telegram are the public contact channels.
- [x] `/admin` leads CRM demo: SHA-256 login gate with cooldown and session, demo
      access, KPI cards, availability switch, search/filter/status/delete, seed leads,
      CSV export, XSS-safe rendering, UA/EN + dark/light, noindex isolation.
- [ ] Replace the client-side admin demo gate with server-side auth before storing any
      real or confidential lead data.
- [x] Brand mark in header: `public/eagle-ref.jpeg` embedded directly in `Logo.astro` (`<img>`), black background masked via CSS blend modes for dark/light themes; `public/favicon.svg` ships the monochrome layered mark (previously referenced but missing).
- [x] Tech stack reordered languages-first; Docker icon replaced with a clean, guaranteed-solid SVG (9 `<rect>` containers + 1 whale-body `<path>`, `viewBox="0 0 24 24"`, `fill="currentColor" stroke="none"`) rendered via `TechStack.astro`/`tech.ts` content support.
- [x] Hero right card replaced with interactive `Live Page Audit` hybrid widget (Overview/SEO/Security tabs, real browser timing readout, 350ms re-scan animation, UA/EN, dark/light, CSP-safe bundled script).
- [x] Release verification pass: `og-image.png`, `sitemap.xml`, JSON-LD Schema.org, and `public/_headers` reviewed; `npx astro check` and `npm run build` pass with 0 errors.
- [x] Content polish pass: footer social buttons compacted, Telegram Ads added to paid acquisition, form placeholders formalized, em/en dashes replaced with hyphens in `src/` copy.
- [x] Linguistic audit pass: UA Orthography 2019 fixes, geography/tagline/CTA/consent copy updates, Russianism and hyphen cleanup, EN mirrors verified.
- [ ] Have the Ukrainian and English Privacy Policy and Terms of Use reviewed by a Ukrainian lawyer before launch.
- [ ] Finish the SEO P1/P2 backlog from the technical SEO audit: optional breadcrumbs on legal pages, real Core Web Vitals / Lighthouse verification before launch.
- [x] Social links resolved for the portfolio build: only Telegram (`https://t.me/l2zyy`) is rendered; non-interactive LinkedIn/Instagram placeholders were removed from the footer.
- [x] Contact form now blocks native GET submission (`method="post"`), shows a `<noscript>` fallback with the contact email, and reports localStorage write failures instead of a false success.
- [ ] Run the security audit on a Cloudflare preview deployment (headers and exposure checks cannot be validated by `astro dev`).
- [ ] Decide whether privacy-friendly analytics are needed; if yes, update the CSP and privacy policy first.
- [ ] Confirm the production domain and update `site`/canonicals if it changes.

## Session protocol

1. Read `AGENTS.md` and this file.
2. Check `git status` before editing; preserve unrelated work.
3. Update the decisions or pending tasks here when architecture or approved settings
   change.
4. Never duplicate the full rule set from `AGENTS.md` in this file.
