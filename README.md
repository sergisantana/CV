# Sergi Santana — Portfolio

Personal portfolio and CV for [Sergi Santana](https://sergisantana.github.io/CV/), built with Astro and Tailwind CSS and deployed as a static site on GitHub Pages.

## Run locally

Use Node.js 24 and npm 10 or later. The required runtime is recorded in [`.nvmrc`](./.nvmrc).

On Windows with nvm-windows, run these commands in PowerShell, then close and reopen the VS Code terminal so it picks up the new `PATH`:

```powershell
nvm install 24
nvm use 24
node --version
```

Confirm the output starts with `v24.` before continuing.

```sh
npm ci
npm run dev
```

Astro starts the local development server and prints its URL. The CV download is generated from the LaTeX source during deployment, so it may not be available in local development unless the PDFs have been compiled and copied.

In PowerShell on Windows, use `npm.cmd ci` and `npm.cmd run dev` if script execution blocks `npm.ps1`.

To prepare the PDFs locally, compile the three sources in `cv/` with your LaTeX toolchain, then run:

```sh
npm run prepare:cv
npm run build
npm test

```

The generated `public/cv-sergi-santana.pdf` is intentionally not committed as a placeholder: deployment creates it from `cv/SergiSantanaCV_EN.tex`. The English PDF is also staged under `public/Sergi_Santana_Ruiz_CV.pdf`.

## Update content

- Edit all website copy and section data in [`src/data/content.ts`](./src/data/content.ts), including About, navigation, contact, skills, Academy, Talks, and experience.
- Experience entries use `bullets` and `skills` arrays. Add or remove strings to update the explanation and its skills block; the layout updates automatically.
- The Skills groups in `skillGroups` follow the categories in `cv/SergiSantanaCV_EN.tex`; documentation links and language proficiency are stored with each item.
- Wrap any words in rendered copy with `**double asterisks**` to display them in bold. For example: `"Build **Android Automotive** platforms."`
- Talk photos are imported in `src/data/content.ts` from `src/assets/images/`, where Astro optimizes them at build time.
- The About avatar uses `public/images/avatar-idle.png` by default and `public/images/avatar-wave.png` for the greeting; replace those files to update its two states. Talk photos go in `src/assets/images/`.
- Official organization logos are stored in `public/images/logos/`. Technology logos used by Skills are stored locally in `public/images/skills/`.
- Astro components under `src/components/` control layout and styling; edit these when changing presentation rather than copy.
- The English PDF CV source is `cv/SergiSantanaCV_EN.tex`. The deployment workflow compiles it before building the site.
- Run `npm run build` and `npm test` to check the static output locally. The automated workflow also verifies that the English PDF and the project-site base paths are present before deployment.

## Deployment

The workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) runs on pushes to `main` and can also be started manually. It compiles the English LaTeX CV, builds Astro into `dist/`, tests the production output, and deploys it to GitHub Pages.

The project is published at <https://sergisantana.github.io/CV/>. `astro.config.mjs` sets the GitHub Pages origin and `/CV` base path so generated and public assets work from the repository URL. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions** and leave **Custom domain** empty.
