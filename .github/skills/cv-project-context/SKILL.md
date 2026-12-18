---
name: cv-project-context
description: Project-specific guidance for editing, translating, or validating this multilingual CV, its mobile web version, and PDF deployment.
---

# CV project context

This repository contains Sergi Santana Ruiz's Astro and Tailwind CSS portfolio, the three LaTeX CV sources, and the static GitHub Pages deployment workflow at `.github/workflows/deploy.yml`.

## Content locations

- `cv/SergiSantanaCV_EN.tex`, `cv/SergiSantanaCV_ES.tex`, and `cv/SergiSantanaCV_CA.tex` are the PDF sources.
- `src/data/content.ts` is the single source for editable website copy and section data, including experience bullets, skills, Academy, Talks, navigation, and Contact.
- Talk photos are imported from `src/assets/images/` in `src/data/content.ts`; `src/data/brandLogo.ts` contains the shared logo type.
- `src/components/` contains the reusable Astro page sections and controls; `src/layouts/Layout.astro` owns metadata and the color theme bootstrap.
- `src/styles/global.css` imports Tailwind CSS and holds global accessibility and motion preferences.
- `astro.config.mjs` configures the GitHub Pages project URL and `/CV` base path. `scripts/copy-cvs.mjs` stages compiled CV PDFs into the static public directory.

## Change guidance

- Update `src/data/content.ts` for portfolio copy and section entries. Experience descriptions are `bullets` arrays; render them with a data-driven list so any number of bullets works.
- Keep career and education descriptions and dates consistent with the LaTeX CV sources.
- Keep the requested PDF path `/cv-sergi-santana.pdf` stable. The deploy workflow compiles all three TeX sources and stages the English, Spanish, and Catalan PDFs before building Astro.
- Keep links keyboard accessible, respect reduced-motion preferences, and preserve semantic heading structure when modifying components.
- Run `npm run build` followed by `npm test` to validate the generated site. The deployment workflow performs the same checks and verifies that the PDFs and `/CV` URLs are present in `dist/`. Run `git diff --check` as a final whitespace check.
