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

The generated `public/cv-sergi-santana.pdf` is intentionally not committed as a placeholder: deployment creates it from `cv/SergiSantanaCV_EN.tex`. The Spanish and Catalan PDF downloads are also copied into the published site.

## Update content

- Edit the role entries in [`src/data/experience.ts`](./src/data/experience.ts).
- Add or update talks and events in [`src/data/talks.ts`](./src/data/talks.ts), including their links and photo captions.
- Add skills and academy entries in [`src/data/skills.ts`](./src/data/skills.ts) and [`src/data/academy.ts`](./src/data/academy.ts).
- The About avatar uses `public/images/avatar-idle.png` by default and `public/images/avatar-wave.png` for the greeting; replace those files to update its two states. Talk photos go in `src/assets/images/`.
- Official organization logos are stored in `public/images/logos/`; the MWC 2025 image is imported from `src/assets/logos/` for build-time optimization. Technology logos used by Skills are stored locally in `public/images/skills/`.
- Update the introduction, contact information, or page layout in the corresponding Astro components under `src/components/`.
- The PDF CV sources remain in `cv/`. The deployment workflow compiles all three LaTeX documents before building the site.
- Run `npm run build` and `npm test` to check the static output locally. The automated workflow also verifies that all PDFs and the project-site base paths are present before deployment.

## Deployment

The workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) runs on pushes to `main` and can also be started manually. It compiles the LaTeX CVs, builds Astro into `dist/`, tests the production output, and deploys it to GitHub Pages.

The project is published at <https://sergisantana.github.io/CV/>. `astro.config.mjs` sets the GitHub Pages origin and `/CV` base path so generated and public assets work from the repository URL. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions** and leave **Custom domain** empty.
