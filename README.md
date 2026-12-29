# blog

Santiago Jimenez Giraldo's personal blog, built with [Astro](https://astro.build). It's
bilingual (English at `/`, Spanish at `/es/`), static, and uses a terminal-style design with a
light/dark toggle.

## develop

```sh
bun install
bun run dev       # http://localhost:4321 (search index isn't available in dev)
bun run build     # astro build + pagefind index → dist/
bun run preview
bun run check     # type-check
```

## features

- **Search**: [Pagefind](https://pagefind.app) indexes posts, about and uses after the build, with a separate index per language. The UI is at `/search/` (`/es/search/`), and pressing <kbd>/</kbd> anywhere opens it. Content is indexed if it's inside `data-pagefind-body`.
- **OG images**: `src/pages/og/[...slug].png.ts` renders a terminal-style 1200×630 card for every post and one per language for the site (satori + resvg, at build time).
- **Icons**: `favicon.ico` and `apple-touch-icon.png` are generated at build time from `src/lib/icon.ts`. `public/favicon.svg` uses the same mark.
- **Heading anchors**: a Sätteri plugin (`src/markdown/heading-anchors.mjs`) turns the `##` prefix of each heading into its permalink.
- **Prose**: styles for tables, footnotes, task lists, `<kbd>`, figures and images, reading time, and a print stylesheet.

## writing a post

Create `src/content/blog/en/<slug>.md` and/or `src/content/blog/es/<slug>.md`:

```md
---
title: 'my post'
description: 'one-line summary'
pubDate: 2027-01-01
tags: ['zig']
draft: true   # shown in dev, hidden in production builds
---
```

If both folders use the same `<slug>`, the two posts are linked as translations of each other.

## layout

```
src/
  content.config.ts      collection schema
  content/blog/{en,es}/  posts
  i18n/ui.ts             UI strings and locale helpers
  lib/                   post queries, shared route logic (paths, RSS)
  data/uses.ts           /uses page content (bilingual)
  components/views/      shared page bodies (Home, PostView)
  pages/                 English routes
  pages/es/              Spanish routes
  layouts/Base.astro
  styles/global.css      theme variables (light/dark)
```

## deploy (Cloudflare Pages)

- Build command: `bun run build`
- Output directory: `dist`
- Environment variable: `SITE_URL=https://<your-domain>` (used for canonical URLs, RSS and the sitemap)

You can also deploy from the CLI: `SITE_URL=https://<domain> bun run build && bunx wrangler pages deploy dist --project-name blog`.
