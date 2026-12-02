# LazyStudio

Bilingual (Ukrainian / English) single-page website for LazyStudio — an engineering
engineering and digital studio based in Kyiv, Ukraine.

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

## Structure

```text
public/
  _headers              # Cloudflare Pages security headers
  scripts/theme-init.js # pre-paint theme restore (no FOUC)
src/
  components/           # Header, Hero, Services, Process, Contact, Footer…
  i18n/                 # Ukrainian and English content + legal documents
  layouts/BaseLayout.astro
  lib/                  # validation helpers and icon paths
  pages/                # /, /privacy, /terms and /en equivalents
  styles/global.css     # design tokens, theme, component styles
```

## Routes

| Page | Ukrainian | English |
| --- | --- | --- |
| Home | `/` | `/en` |
| Privacy | `/privacy` | `/en/privacy` |
| Terms | `/terms` | `/en/terms` |

## Notes

- Ukrainian is the default locale; English lives under `/en`.
- Dark theme is the default and is persisted in `localStorage` under `theme`.
- The lead form validates and simulates success on the client. Replace the
  timeout in `src/components/Contact.astro` with a Telegram Bot + Email webhook
  when the backend is ready. Never expose secrets in client code.
- `public/_headers` is applied by Cloudflare Pages, not by `astro preview`.
