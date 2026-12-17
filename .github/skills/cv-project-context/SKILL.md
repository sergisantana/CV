---
name: cv-project-context
description: Project-specific guidance for editing, translating, or validating this multilingual CV, its mobile web version, and PDF deployment.
---

# CV project context

This repository contains Sergi Santana Ruiz's multilingual CV and a static GitHub Pages site. The three LaTeX documents are compiled into downloadable PDFs by `.github/workflows/build-cv.yml`.

## Content locations

- `cv/SergiSantanaCV_EN.tex`, `cv/SergiSantanaCV_ES.tex`, and `cv/SergiSantanaCV_CA.tex` are the PDF sources.
- The English mobile CV is embedded in `index.html`.
- `assets/translations/es.html` and `assets/translations/ca.html` are HTML fragments for the Spanish and Catalan mobile CVs. Keep them as fragments; `js/language.js` fetches them and inserts them into `.mobile-cv`.
- `js/language.js` defines each language's document metadata, PDF filename, and translation fragment path.
- `assets/css/style.css` hides the PDF iframe and displays `.mobile-cv` at mobile widths. The desktop site displays the PDF in an iframe.

## Change guidance

- When CV content changes, update the corresponding mobile HTML as well as the LaTeX source so the PDF and mobile CV stay consistent. For English, update the content embedded in `index.html`; for Spanish and Catalan, update their respective translation fragments.
- Preserve factual consistency across languages, including role titles, employers, dates, locations, achievements, skills, and education. Keep technical names and URLs unchanged unless the source content changes.
- Keep translation files as HTML fragments and preserve the classes used by the mobile stylesheet, especially `profile-name`, `profile-title`, `profile-contact`, and `role`.
- Follow existing language conventions: Spanish for Spain in `ES`, and Catalan in `CA`.
- The GitHub Actions workflow compiles all three `.tex` files and copies the resulting PDFs and website assets into the Pages artifact. Check that PDF filenames referenced by `js/language.js` match the workflow's output names.
- There is no project package manifest or external test dependency. Run the checks with `node --test tests/site.test.js tests/language.test.js`. GitHub Actions runs them before compiling the PDFs; run `git diff --check` as a final whitespace check.
