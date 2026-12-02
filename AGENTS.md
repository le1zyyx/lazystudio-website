# AGENTS.md

Operating guide for AI agents and contributors working on this repository.

This file is the source of truth for architecture, design, localization, security, and
quality rules. Read it fully before making changes. If a request conflicts with this
document, stop and ask — do not silently relax a rule.

For current decisions, approved settings, and open work, also read
[`PROJECT_STATE.md`](./PROJECT_STATE.md). It is a lightweight, Git-tracked memory file
that every fresh session and subagent should load after this document.

---

## 1. Project at a glance

A marketing website for an engineering & digital studio based in Kyiv, Ukraine.
The studio builds software for clients in Ukraine and worldwide. The site presents the
team as **"ми" / "we"** — never as named individuals.

| Item | Value |
| --- | --- |
| Framework | Astro (latest stable), static output |
| Language | TypeScript, `strict: true` |
| Styling | Tailwind CSS + CSS custom properties |
| Hosting | Cloudflare Pages (`dist/` static assets) |
| UI frameworks | None (no React/Vue/Svelte/Solid) |
| Locales | Ukrainian (`uk`, default) and English (`en`) only |
| Default theme | Dark |
| Form backend | None assumed; endpoint injected via env or Pages Function |

**Hard constraints**

- **NEVER** add Russian or any third language: no copy, routes, metadata, comments,
  alt text, test fixtures, or placeholder strings.
- **NEVER** add personal names, team member profiles, team photos, client logos,
  testimonials, or a portfolio/case-studies section. These are intentionally absent.
- **NEVER** hardcode secrets, API keys, tokens, or private endpoints. See §7.
- **NEVER** introduce a heavy client-side UI framework. Interactivity is vanilla
  TypeScript in small, scoped modules.
- **Palette is fixed**: dark `#09090B` with muted emerald `#10B981`; the light theme
  (pure `#FFFFFF`, `#059669` accents, `#047857` text accents) exists only behind the
  theme switcher.
- **Comments are noise**: write self-explanatory code. No obvious or decorative
  comments. Only concise `// IMPORTANT:` or `// TODO:` notes at secrets, the
  Telegram/Email webhook, or security-header configuration.

---

## 2. Commands

Use **npm** (the project standard). Do not switch package managers or commit lockfiles
from another tool.

```bash
npm install          # install dependencies
npm run dev          # local dev server (http://localhost:4321)
npm run check        # astro check — TypeScript + Astro diagnostics
npm run build        # production build to dist/ (MUST pass)
npm run preview      # preview the built site
```

Rules:

- Run `npm run build` after **every** change set. A task is not done while the build
  fails or emits TypeScript/Astro errors.
- Run `npm run check` for type-heavy changes. `build` alone does not type-check
  `.astro` frontmatter as thoroughly.
- Do not suppress errors with `@ts-ignore`, `@ts-expect-error`, `any`, or by disabling
  strict mode. Fix the root cause.
- `public/_headers` is applied by Cloudflare Pages, not by `astro dev` or `preview`.
  To validate headers locally, use `npx wrangler pages dev dist` after a build.

Required `package.json` scripts:

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "check": "astro check"
  }
}
```

Node: use the current LTS (22+). Declare it in `engines` and `.nvmrc`.

---

## 3. Repository structure

Keep components modular and translations centralized. Target layout:

```text
.
├── AGENTS.md
├── opencode.json              # MCP + permissions for the agent workspace
├── logo-concepts.html         # standalone logo board (not part of the build)
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── .opencode/
│   ├── agents/                # frontend, security, content subagents
│   ├── commands/              # /audit, /check
│   └── skills/                # astro-ui, appsec-audit
├── .vscode/                   # editor settings + extension recommendations
├── public/
│   ├── _headers
│   ├── favicon.svg
│   ├── robots.txt
│   └── scripts/
│       └── theme-init.js        # blocking, pre-paint theme restore
└── src/
    ├── components/
    │   ├── Header.astro
    │   ├── Footer.astro
    │   ├── ThemeToggle.astro
    │   ├── Logo.astro
    │   ├── Hero.astro
    │   ├── Services.astro
    │   ├── Approach.astro
    │   ├── ContactForm.astro
    │   ├── SectionHeading.astro
    │   └── ui/                  # Button, Card, Field, Badge…
    ├── layouts/
    │   └── BaseLayout.astro
    ├── pages/
    │   ├── index.astro          # UK home        /
    │   ├── privacy.astro        # UK privacy     /privacy
    │   ├── terms.astro          # UK terms       /terms
    │   └── en/
    │       ├── index.astro      # EN home        /en
    │       ├── privacy.astro    # EN privacy     /en/privacy
    │       └── terms.astro      # EN terms       /en/terms
    ├── i18n/
    │   ├── ui.ts                # shared types + dictionaries (uk, en)
    │   └── index.ts             # getLangFromUrl, useTranslations, route helpers
    ├── lib/
    │   ├── validation.ts        # form schema + sanitizers (pure, testable)
    │   └── theme.ts             # theme constants/types (shared with script)
    ├── styles/
    │   └── global.css           # Tailwind import, tokens, base styles
    └── consts.ts                # site name, contact email, social links
```

Conventions:

- Components: `PascalCase.astro`; utilities: `camelCase.ts`; constants: `UPPER_SNAKE_CASE`.
- One component = one responsibility. Extract repeated markup instead of copying it.
- Page files compose components and pass localized props; they should not contain large
  blocks of copy.
- No business copy hardcoded in components — read it from `src/i18n/`.
- No barrel files beyond `src/i18n/index.ts`; keep imports explicit.
- Co-locate component-scoped styles in the `.astro` file. Global styles only in
  `src/styles/global.css`.

---

## 4. Astro configuration

Static output, no adapter. Cloudflare Pages serves `dist/` directly.

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://example.com', // MUST be replaced with the real production origin
  output: 'static',
  trailingSlash: 'never',
  build: {
    // Avoid inline <style> so CSP can stay strict (see §7).
    inlineStylesheets: 'never',
  },
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
```

- Tailwind CSS v4 via `@tailwindcss/vite` and `@import "tailwindcss";` in `global.css`.
- `Astro.site` is required: canonical and `hreflang` URLs must be absolute.
- Do not add `@astrojs/cloudflare` unless the project moves to SSR. Static is deliberate.
- Do not add client directives (`client:*`) — there are no UI framework islands.

---

## 5. Localization (UA + EN)

### 5.1 Routes

| Page | Ukrainian (default) | English |
| --- | --- | --- |
| Home | `/` | `/en` |
| Privacy | `/privacy` | `/en/privacy` |
| Terms | `/terms` | `/en/terms` |

- Ukrainian is the default and lives at the root (no `/uk` prefix).
- English is always prefixed with `/en`.
- Canonical UK home is `https://<domain>/`; EN home is `https://<domain>/en`.
- All internal links must be locale-correct. A language switcher must link to the
  **same page** in the other locale, not to the home page.

### 5.2 Translation source

All UI strings live in `src/i18n/ui.ts`:

```ts
export const languages = { uk: 'Українська', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'uk';

export const ui = {
  uk: {
    'nav.services': 'Послуги',
    // …
  },
  en: {
    'nav.services': 'Services',
    // …
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type TranslationKey = keyof (typeof ui)[typeof defaultLang];
```

Requirements:

- `uk` is the source of truth; `en` must be a natural translation, not a literal one.
- Both dictionaries must have **identical key sets**. Enforce with a shared
  `TranslationKey` type and `satisfies` so a missing key fails the build.
- No string concatenation for sentences; use complete phrases or simple interpolation
  helpers with explicit placeholders.
- `src/i18n/index.ts` exposes:

```ts
export function getLangFromUrl(url: URL): Lang;
export function useTranslations(lang: Lang): (key: TranslationKey) => string;
export function localizePath(path: string, lang: Lang): string;
```

### 5.3 Document metadata

Every page must set:

- `<html lang="uk">` or `<html lang="en">`.
- Localized `<title>` and `<meta name="description">` (unique per page, 50–160 chars
  for descriptions).
- `<link rel="canonical" href="…">` pointing at the current locale URL.
- Alternates on **every** page:

```astro
<link rel="alternate" hreflang="uk" href={new URL(ukPath, Astro.site)} />
<link rel="alternate" hreflang="en" href={new URL(enPath, Astro.site)} />
<link rel="alternate" hreflang="x-default" href={new URL(ukPath, Astro.site)} />
```

- Open Graph: `og:locale` = `uk_UA` / `en_US`, plus `og:title`, `og:description`,
  `og:type`, `og:url`. `x-default` always points to the Ukrainian version.
- Privacy and Terms exist in both locales. Never ship one without the other.

### 5.4 Copy and brand voice

- Refer to the studio as **"ми" / "we"**. No "I", no named founders.
- State the positioning plainly: an engineering & digital studio
  (Engineering, Security, Product Management, QA) based in Kyiv, Ukraine, working
  across Ukraine and globally.
- Tone: calm, precise, confident. No hype, no buzzword stacking, no fake metrics,
  no invented clients or awards.
- Ukrainian copy must be proper Ukrainian (not a Russian transliteration). Use correct
  apostrophes, dashes, and quotation marks (`«»`). English copy uses sentence case.

---

## 6. Visual design and theming

### 6.1 Palette

Define tokens once in `global.css` and map them into Tailwind via `@theme`. Never
hardcode hex values in components.

| Token | Dark | Light | Usage |
| --- | --- | --- | --- |
| `--bg` | `#09090B` | `#FFFFFF` | Page background |
| `--surface` | `#111113` | `#F8FAFC` | Cards, header, panels |
| `--surface-2` | `#17171A` | `#F1F5F9` | Elevated controls, hover fills |
| `--border` | `#27272A` | `#E2E8F0` | Hairlines, dividers |
| `--fg` | `#F4F4F5` | `#09090B` | Primary text |
| `--muted` | `#A1A1AA` | `#334155` | Secondary text (light value derived for AA) |
| `--accent` | `#10B981` | `#059669` | Links, focus, primary actions |
| `--accent-strong` | `#34D399` | `#047857` | Hover/pressed, small text on light |

The raw variables are named `--bg`, `--surface`, etc., and are mapped to Tailwind
`--color-*` tokens in `@theme inline`. Do not name the raw variable and the theme token
identically — that creates a circular reference.

Rules:

- Muted emerald only. **No neon, no purple gradients, no rainbow accents.**
- Hover glow must be soft: low-opacity emerald shadow or `color-mix`, e.g.
  `box-shadow: 0 0 0 1px color-mix(in oklab, var(--color-accent) 35%, transparent)`.
- If `#059669` fails WCAG AA for body-size text on light backgrounds, use
  `--color-accent-strong` (`#047857`) for text/links and keep `#059669` for
  large text, icons, and decoration.
- Borders are 1px and low-contrast. Avoid heavy shadows; depth comes from surface
  elevation and hairlines.
- Radius scale: `8px` controls, `12px` cards, `16px` feature panels. Be consistent.
- Spacing follows a 4px base scale. Use Tailwind spacing utilities, not arbitrary px.

### 6.2 Theme switching

- Default is **dark**, regardless of OS preference, unless the user chose otherwise.
- The chosen theme is persisted in `localStorage` under the key `theme`
  (`"dark" | "light"`).
- Apply the theme as `data-theme="dark|light"` on `<html>`, and set
  `document.documentElement.style.colorScheme` to match.
- **No flash of unstyled/wrong content (FOUC).** Restore the theme *before first
  paint* using a small, render-blocking external script referenced in `<head>`,
  before the stylesheet:

```html
<script src="/scripts/theme-init.js"></script>
```

`public/scripts/theme-init.js`:

```js
(() => {
  try {
    const saved = localStorage.getItem('theme');
    const theme = saved === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {
    document.documentElement.dataset.theme = 'dark';
  }
})();
```

- Do **not** use an inline `<script>` for this; an external blocking script keeps the
  CSP free of `'unsafe-inline'` and avoids hash churn.
- The toggle is a real `<button>` with an accessible name that reflects the action
  (`aria-label="Увімкнути світлу тему"` / `"Switch to light theme"`), `type="button"`,
  `aria-pressed`, visible focus ring, and full keyboard support.
- Update `aria-pressed`/label after toggling and persist the value. Wrap
  `localStorage` access in `try/catch`.
- Animate theme changes with a short color transition, disabled under
  `prefers-reduced-motion: reduce`.

### 6.3 Tailwind setup

```css
/* src/styles/global.css */
@import "tailwindcss";

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root,
[data-theme="dark"] {
  --bg: #09090b;
  --surface: #111113;
  --border: #27272a;
  --fg: #f4f4f5;
  --muted: #a1a1aa;
  --accent: #10b981;
  --accent-strong: #34d399;
}

[data-theme="light"] {
  --bg: #ffffff;
  --surface: #f8fafc;
  --border: #e2e8f0;
  --fg: #09090b;
  --muted: #334155;
  --accent: #059669;
  --accent-strong: #047857;
}

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-border: var(--border);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-accent: var(--accent);
  --color-accent-strong: var(--accent-strong);
}
```

- Use semantic utilities (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`,
  `border-border`, `text-accent`) rather than raw palette classes.
- Prefer CSS variables for anything that must change with the theme.

### 6.4 Accessibility baseline

Target WCAG 2.2 AA:

- One `<h1>` per page; headings descend in order.
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`.
- Skip-to-content link as the first focusable element.
- All interactive elements reachable and operable by keyboard; visible
  `:focus-visible` ring using the accent color.
- Form fields have `<label>`, `aria-describedby` for errors, and `aria-invalid`.
- Images have meaningful `alt`; decorative images use `alt=""`.
- Respect `prefers-reduced-motion` for transitions and animations.
- No text baked into images. Do not rely on color alone to convey meaning.

---

## 7. Security

### 7.1 `public/_headers`

Ship this file (Cloudflare Pages syntax). Keep it strict; only loosen a directive when
a documented feature requires it.

```text
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
```

Notes:

- `style-src 'self'` is only valid with `build.inlineStylesheets: 'never'` and no
  inline `style` attributes. If an inline style is unavoidable, prefer moving it to
  CSS; as a last resort add a hash — never blanket `'unsafe-inline'`.
- If the contact form posts to an external origin, add **only that origin** to
  `connect-src` and `form-action`. Do not use `*`.
- Add `frame-ancestors 'none'` (CSP) alongside `X-Frame-Options: DENY` for legacy
  coverage.
- Do not weaken HSTS to test locally; test on a preview deployment.

### 7.2 Secrets and configuration

- Never commit `.env`, `.dev.vars`, keys, tokens, or webhook URLs with embedded secrets.
- Client-visible config must use `PUBLIC_`-prefixed env vars **only** for non-secret
  values (e.g. a public form endpoint URL).
- Secrets belong in Cloudflare Pages environment variables and are consumed by a
  Pages Function or Worker — never shipped to the browser.
- If no backend exists, the form may post to a third-party form service via a public
  endpoint. That endpoint is configuration, not a secret; still keep it in an env var
  so it can change without code edits.
- Never log form submissions, email addresses, or IPs to the console in production.

### 7.3 Lead form

Fields: `name`, `email`, `message`, plus the honeypot `website_url`.

- Honeypot `website_url`:
  - Rendered but visually hidden off-screen (not `type="hidden"`, which bots skip).
  - `tabindex="-1"`, `autocomplete="off"`, `aria-hidden="true"`.
  - If it contains any value, silently treat the submission as successful and send
    nothing. Never reveal the trap in UI or errors.
- Client-side validation (`src/lib/validation.ts`, pure functions):
  - Trim all inputs; reject control characters and null bytes.
  - `name`: 2–80 chars, letters/spaces/hyphens/apostrophes (Unicode-aware).
  - `email`: single `@`, valid domain, max 254 chars; normalize to lowercase.
  - `message`: 10–2000 chars, no HTML tags.
  - Validate on blur and on submit; show inline, localized error messages tied to the
    field via `aria-describedby`.
  - Disable the submit button while submitting; show a localized success/error state.
- Sanitization:
  - Never inject user input via `innerHTML`/`insertAdjacentHTML`. Use `textContent`.
  - Encode output if it is ever rendered server-side.
- Server-side (if/when a backend is added): re-validate everything, enforce rate
  limits, verify the honeypot again, and return generic errors. Client validation is
  UX, not a security boundary.
- No secrets in the form module. No API keys in `src/`.

---

## 8. Content and page scope

Ship only what is specified. The current site consists of:

1. **Home** — hero, positioning, services (Engineering, Security, Product Management,
   QA), approach/process, contact form, footer.
2. **Privacy Policy** — localized, plain-language, GDPR-aware.
3. **Terms of Use** — localized.

Explicitly out of scope until requested:

- Portfolio, case studies, project showcases.
- Team section, bios, photos, personal names.
- Blog, testimonials, client logos, pricing tables.
- Any language other than Ukrainian and English.

If asked to add one of these, confirm first and update this document.

---

## 9. Engineering rules

- TypeScript `strict: true`; no implicit `any`; no non-null assertions unless provably
  safe; prefer `unknown` + narrowing over `any`.
- Validate external data at boundaries (env vars, form payloads, URL params).
- Keep modules small and pure where possible; DOM code stays in the browser and is
  guarded for SSR (`if (typeof document !== 'undefined')` or inside `is:inline`/module
  scripts that run client-side).
- Astro scripts: prefer bundled `<script>` (module) for behavior. The only inline-ish
  exception is the pre-paint theme script, which is an external blocking file (§6.2).
- No new dependencies without justification. No jQuery, lodash, moment, icon packs
  that ship megabytes, or CSS-in-JS runtimes. Inline SVG icons only.
- No analytics or third-party scripts unless explicitly requested; they require CSP
  updates and a privacy-policy update.
- Keep the HTML semantic and minimal. Avoid wrapper `<div>` soup.
- Do not reformat or "clean up" files unrelated to your task. Do not rename public
  routes or translation keys without updating every reference.
- Preserve existing user work. If a file looks unrelated or half-finished, leave it
  alone unless the task requires touching it.

### Comments

- Code must explain itself: clear names, small functions, no narration of the obvious.
- No banner comments, section dividers, JSDoc restatements, or "what this does" notes.
- The only allowed comments are concise notes at a real decision point:
  - `// IMPORTANT:` for a security or correctness constraint that is easy to break.
  - `// TODO:` for a deferred integration.
- Reserve them for three places only: API keys/env wiring, the Telegram/Email
  webhook handoff, and `public/_headers` / CSP changes. Delete anything else in review.

### Performance budget

- No client-side framework runtime.
- JS shipped to the browser should stay well under 20 KB gzipped (excluding the tiny
  theme script).
- Prefer system font stacks; if a webfont is added, self-host it, subset it, use
  `font-display: swap`, and preload only the weights actually used.
- Optimize images (AVIF/WebP, explicit dimensions, lazy-load below the fold).
- Target Lighthouse: Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95,
  SEO ≥ 95 on mobile.

---

## 10. Definition of done

Before reporting a task complete, verify all of the following:

- [ ] `npm run build` passes with zero errors and zero warnings that matter.
- [ ] `npm run check` passes (types, Astro diagnostics).
- [ ] Both `/` and `/en` render; Privacy and Terms exist in both locales.
- [ ] `hreflang` (`uk`, `en`, `x-default`), canonical, and `lang` are correct on every
      page.
- [ ] Language switcher preserves the current page.
- [ ] Dark is the default; toggle persists across reloads; **no theme flash** on load.
- [ ] Keyboard navigation works end to end; focus states are visible; contrast passes AA.
- [ ] Form: honeypot present and inert for humans; validation messages localized;
      no secrets in client code.
- [ ] `public/_headers` is present with all required headers.
- [ ] No Russian text, no personal names/photos, no portfolio content.
- [ ] No new heavy dependencies or client framework code.
- [ ] No hardcoded copy in components — all strings come from `src/i18n/`.
- [ ] No unnecessary comments; only `// IMPORTANT:` / `// TODO:` at secrets, the
      webhook, or security headers.
- [ ] `PROJECT_STATE.md` reflects any changed architecture decision, approved
      setting, or newly finished/pending task.

If a check cannot be run in the current environment, say so explicitly in the final
summary instead of claiming it passed.

---

## 11. Multi-agent workspace

`opencode.json` and `.opencode/` configure the project workspace. Keep it lean.

| Piece | Location | Role |
| --- | --- | --- |
| MCP | `opencode.json` → `context7` | Live Astro/Tailwind docs; `webfetch` is the fallback |
| `frontend` | `.opencode/agents/frontend.md` | Astro/Tailwind implementation |
| `security` | `.opencode/agents/security.md` | Read-only AppSec audit; never edits |
| `content` | `.opencode/agents/content.md` | UA/EN B2B copy and on-page SEO |
| `astro-ui` | `.opencode/skills/astro-ui/SKILL.md` | UI conventions and verification |
| `appsec-audit` | `.opencode/skills/appsec-audit/SKILL.md` | Audit checklist and report format |
| `/audit` | `.opencode/commands/audit.md` | Runs the security subagent |
| `/check` | `.opencode/commands/check.md` | Runs `check` + `build` |

Rules:

- Subagents are bound by this document. Their prompts may narrow scope, never relax a
  hard constraint.
- `security` is read-only: no edits, no writes, no destructive shell. It reports
  findings; the parent decides.
- `content` edits copy only (`src/i18n/`, page frontmatter). It never touches
  components, styles, or security headers.
- Permissions: edits and routine `npm`/`npx`/`git` inspection are allowed; `rm -rf`
  and `git push` ask; `.env*` and `.dev.vars` reads are denied.
- Add no new agents, skills, MCP servers, or dependencies without a concrete need.
- `logo-concepts.html` is a scratch board for choosing a mark. It is not shipped and
  must not be copied into `public/` or `dist/`.
