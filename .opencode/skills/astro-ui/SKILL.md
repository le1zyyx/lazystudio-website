---
name: Astro UI
description: Build or refine LazyStudio UI with Astro, Tailwind tokens, and the repo's accessibility and CSP rules
---

# Astro UI

Read `AGENTS.md`, `src/styles/global.css`, and `src/i18n/ui.ts` before editing.

## Composition

- One component, one responsibility. Reuse `SectionHeading`, `Icon`, `Logo`, and
  the `btn`/`card`/`field` classes instead of new markup.
- Tokens only: `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-border`,
  `text-accent`, `text-accent-strong`. Never hardcode hex values.
- Copy lives in `src/i18n`. Components receive `lang` and read strings from `ui`.
- Dark is the default. Light styles go through `[data-theme="light"]` tokens.

## Interaction

- Vanilla TypeScript in scoped `<script>` blocks. Guard browser APIs.
- Real `<button>`/`<a>` elements, visible `:focus-visible`, keyboard support,
  `aria-*` state kept in sync.
- No client framework, no `client:*` directives, no inline `<style>`.

## Verify

```bash
npm run check
npm run build
```

Then confirm: both locales render, one `<h1>`, no console errors, no inline
scripts/styles in `dist/`, and the form still validates. Report changed files
and the build result.
