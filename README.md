# LazyStudio

Bilingual (Ukrainian / English) marketing site and a self-contained leads CRM demo for
LazyStudio — an engineering and digital studio based in Kyiv, Ukraine.

## Stack

- [Astro](https://astro.build/) with static output
- TypeScript (strict)
- Tailwind CSS v4
- No client-side UI frameworks

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:4321.

## Production build

```bash
npm run build
npm run preview
```

`npm run build` runs `astro check` first, then emits the static site to `dist/`.
`npm run preview` serves the built output locally.

## Routes

| Page | Ukrainian | English |
| --- | --- | --- |
| Home | `/` | `/en` |
| Privacy | `/privacy` | `/en/privacy` |
| Terms | `/terms` | `/en/terms` |
| Admin (noindex) | `/admin` | `/admin` |

## Admin demo

Open `/admin` and choose **Демо-вхід (для перегляду) / Demo Access** to explore the
dashboard without a password. Leads submitted through the contact form are saved in
`localStorage` under `lazystudio_leads_v1`; the admin reads the same store. Use
**Seed demo leads** to add four sample leads and **Export CSV** to download the list.

The password form verifies a SHA-256 digest with the Web Crypto API
(`src/lib/admin-auth.ts`). Only the digest is committed. This is a client-side demo
gate, not server-side authentication — never store confidential data in it.

## Structure

```text
public/
  _headers              # Cloudflare Pages security headers
  favicon.svg           # monochrome geometric mark
  scripts/theme-init.js # pre-paint theme restore (no FOUC)
src/
  components/           # Header, Hero, Services, Process, Contact, Admin dashboard…
  i18n/                 # Ukrainian and English content + legal documents
  layouts/BaseLayout.astro
  lib/                  # validation, lead store, admin auth and icon paths
  pages/                # /, /privacy, /terms, /admin and /en equivalents
  styles/global.css     # design tokens, theme, component styles
```

## Notes

- Ukrainian is the default locale; English lives under `/en`.
- Dark theme is the default and is persisted in `localStorage` under `theme`.
- The lead form validates locally and stores submissions in the browser. Replace the
  timeout in `src/components/Contact.astro` with a Telegram Bot + Email webhook when
  the backend is ready. Never expose secrets in client code.
- `/admin` is excluded from search engines via `robots.txt`, a `noindex` meta tag,
  and `X-Robots-Tag`; it is not part of `sitemap.xml`.
- `public/_headers` is applied by Cloudflare Pages, not by `astro preview`.
