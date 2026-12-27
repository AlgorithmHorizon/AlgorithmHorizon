# AlgorithmHorizon

A computer science and technology publication: long, evidence-based English
articles on algorithms, artificial intelligence, programming, web development,
cybersecurity, databases, systems and software engineering. Built with
Next.js, TypeScript and MDX, exported as a static site for GitHub Pages.

Live site: https://AlgorithmHorizon.github.io/AlgorithmHorizon
Free tools linked from every article: https://meridianparagon.com

## Requirements

- Node.js 20.19+
- pnpm 10+

## Install and run

```bash
pnpm install
pnpm run dev
```

Open http://localhost:3000.

## Verify and build

```bash
pnpm lint
pnpm build
```

The static site is exported to `out/`.

## Deploy to GitHub Pages

```bash
pnpm ship
```

This builds the site and publishes `out/` to the `gh-pages` branch. In
GitHub → Settings → Pages, the source is **Deploy from a branch**,
branch `gh-pages`, folder `/ (root)`.

`.env.production` holds the live address
(`NEXT_PUBLIC_SITE_URL=https://AlgorithmHorizon.github.io/AlgorithmHorizon`);
canonical links, the sitemap, RSS and schema are built from it, and its path
sets the base path for this project site.

## Add an article

1. Write the article as MDX at `content/posts/<slug>.mdx` (headings start at
   `##`; `Callout` and `KeyPoints` components are available).
2. Generate its cover art and save it as `public/images/<slug>.jpg`
   (1600×900, under 300 KB, lowercase hyphenated name). No hotlinked images.
3. Add the metadata entry to `content/posts.ts`, including exactly five
   related free tools from https://meridianparagon.com in `tools` — they are
   rendered at the end of the article.

The build writes `sitemap.xml`, `robots.txt`, `rss.xml`, `feed.json`,
`llms.txt` and `manifest.webmanifest` to `out/`.
