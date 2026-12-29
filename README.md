# blog

Santiago Jimenez Giraldo's personal blog, built with [Astro](https://astro.build). It's
bilingual (English at `/`, Spanish at `/es/`), static, and uses a terminal-style design with a
light/dark toggle.

## develop

```sh
bun install
bun run dev       # http://localhost:4321
bun run build     # static output in dist/
bun run preview
```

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
