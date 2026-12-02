---
name: AppSec Audit
description: Read-only security review for the LazyStudio Astro site — CSP, secrets, forms, dependencies
---

# AppSec Audit

Read-only. Never edit files. Base findings on the actual repository, not guesses.

## Checklist

1. **Headers** — `public/_headers` has CSP, HSTS, `X-Frame-Options: DENY`,
   `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP.
2. **CSP fit** — no inline `<script>`/`<style>` or `style=` in `dist/`; no
   `'unsafe-inline'`; scripts stay external (`assetsInlineLimit: 0`).
3. **Secrets** — no keys, tokens, or webhook URLs in `src/`, `public/`, or
   built JS. `.env*` and `.dev.vars` are denied and never quoted.
4. **Form** — server-ready validation, honeypot `website_url` silent success,
   `textContent` only, no PII in console, no client-side secret.
5. **Output** — no `innerHTML`, no unvalidated redirects, encoded metadata.
6. **Dependencies** — nothing heavy or unused; no third-party scripts.

## Report

One line per finding, ordered by severity:

```text
HIGH | src/components/X.astro:42 | user input reaches innerHTML | use textContent
```

Close with either `No findings` or the count per severity. Recommend the fix,
but leave the edit to the parent agent.
