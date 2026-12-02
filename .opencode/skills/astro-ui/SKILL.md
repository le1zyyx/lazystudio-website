---
name: Astro UI
description: Build or refine LazyStudio UI with Astro, Tailwind tokens, and the repo's accessibility and CSP rules
---

# Astro UI

Read `AGENTS.md`, `PROJECT_STATE.md`, `src/styles/global.css`, and `src/i18n/ui.ts` before editing.

## Design bar: anti-slop

Every screen must look deliberately designed by a senior product designer, not generated from a template.

- No generic "AI template" patterns: fake testimonials, client-logo strips, "trusted by" rows, invented metrics, award badges, or filler copy.
- No repetitive identical 3-column card grids used as the default layout. Let content determine the grid; vary emphasis and rhythm.
- No centered hero + three feature cards + CTA cliché unless the content genuinely demands it.
- No decorative gradients, glassmorphism, floating blobs, emoji icons, or icon soup.
- No lorem ipsum, placeholder brands, or plausible-but-fake case studies.
- One strong idea per section. If a section has nothing to say, delete it instead of filling space.

## Visual hierarchy

- One focal point per page. `h1` dominates, section headings follow, card titles stay quieter.
- Establish order with size, weight, and contrast — not color alone.
- Limit the type scale to four or five sizes. Body copy 15–17px, line-height ≥ 1.6, measure 60–75ch.
- Eyebrows, labels, and metadata stay small and quiet; they must never outweigh the headline.
- Align numbers and statuses on a baseline; use tabular figures where available.
- Scannability beats decoration: short paragraphs, meaningful subheads, no walls of text.

## Space and rhythm

- Generous breathing room. Section padding `py-16 md:py-20` or larger; group related items and separate groups clearly.
- Use the 4px spacing scale consistently and one container width. No arbitrary pixel nudges.
- Panels need 20–32px internal padding, consistent radii (8/12/16), and hairline borders.
- Whitespace is a feature. Asymmetry and negative space are allowed; do not fill every column.

## Contrast and color

- Dark: `#09090B` canvas, `#111113` surfaces, `#F4F4F5` text, `#10B981` accent.
- Light: pure `#FFFFFF` canvas, `#F8FAFC` elevated surfaces, `#E2E8F0` borders, `#09090B` headings, `#334155` body, `#059669` accent.
- One accent only. Emerald is a signal for interaction and emphasis, not decoration.
- Verify WCAG AA: body text ≥ 4.5:1, large text ≥ 3:1, visible focus rings in both themes.
- No gray-on-gray text, no neon, no purple gradients, no rainbow accents.

## Mobile-first perfection

- Design at 360px first, then 768px, then 1280px. Every section must be usable and beautiful at 360px.
- No horizontal scroll, clipped text, or fixed widths that overflow. Tap targets ≥ 44×44px.
- Test long Ukrainian strings — they run wider than English. Never `white-space: nowrap` translated copy.
- Sticky headers must not cover anchors: use `scroll-mt-16` and balanced section padding.
- Reflow grids: one column on mobile, two or three on tablet, four maximum on desktop unless content justifies more.
- Check 200% zoom, keyboard-only use, and `prefers-reduced-motion`.

## Composition

- One component, one responsibility. Reuse `SectionHeading`, `Icon`, `Logo`, and the `btn`/`card`/`field` classes instead of new markup.
- Tokens only: `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `border-border`, `text-accent`, `text-accent-strong`. Never hardcode hex values in components.
- Copy lives in `src/i18n`. Components receive `lang` and read strings from `ui`.
- Brand marks are inline SVG, monochrome, driven by `currentColor`; no icon packs.
- Dark is the default. Light styles go through `[data-theme="light"]` tokens.

## Interaction

- Vanilla TypeScript in scoped `<script>` blocks. Guard browser APIs.
- Real `<button>`/`<a>` elements, visible `:focus-visible`, keyboard support, `aria-*` state kept in sync.
- No client framework, no `client:*` directives, no inline `<style>`.

## Verify

```bash
npm run check
npm run build
```

Then confirm: both locales render, one `<h1>`, no console errors, no inline
scripts/styles in `dist/`, no horizontal overflow at 360px, both themes pass AA,
and the form still validates. Report changed files and the build result.
