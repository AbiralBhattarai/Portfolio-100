# Portfolio-100

Personal portfolio site for Abiral Bhattarai, a Jr. AI/ML Engineer based in Kathmandu, Nepal.

Live at [www.abiral-bhattarai.com.np](https://www.abiral-bhattarai.com.np/).

## Stack

- [Astro](https://astro.build) for the static site.
- Self-hosted Schibsted Grotesk and Fragment Mono fonts.
- GitHub Pages for hosting, deployed by `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

Requires Node 22.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The build output goes to `dist/`.

## Structure

```
src/pages/index.astro       Home page (styles in src/styles/home.css)
src/pages/sectra.astro      Sectra case study
src/pages/work/*.astro      A page per project (Retenos, Usus, riny, …)
src/lib/projects.ts         Every project: title, line, links, install commands
src/lib/academic.ts         The academic page's content: paper, results, interests
src/pages/404.astro         Not-found page
src/components/Loader.astro Intro loader
src/styles/global.css       Global styles and design tokens
public/                     Fonts, favicon, CV, and og.png (link preview)
public/images/              Photos (the Sectra clip photo is CC0, from StockSnap)
DESIGN.md                   Design system
PRODUCT.md                  Product notes
```
