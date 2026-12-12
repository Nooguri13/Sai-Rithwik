# Sai Rithwik Nooguri

Personal portfolio for Sai Rithwik Nooguri, an AI engineer and data scientist. The site keeps his obsidian (`#101211`) and lime (`#d0fa69`) palette, set in Space Grotesk and DM Sans, with an interactive WebGL particle globe.

Live site: [www.sairithwik.com](https://www.sairithwik.com)

## Local development

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Production build

```bash
npm run typecheck
npm run build
npm run preview
```

`npm run build` typechecks with TypeScript, then writes the static site to `dist/`.

Motion follows `prefers-reduced-motion` and can be paused from the hero. If WebGL is unavailable, the hero falls back to a 2D canvas globe.

## GitHub Pages

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow builds `dist/` and deploys it with the official GitHub Pages actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`).

One-time setting: in the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**, not “Deploy from a branch”.

The custom domain `www.sairithwik.com` comes from `public/CNAME`. Vite is configured with `base: '/'` so asset paths stay at the domain root.
