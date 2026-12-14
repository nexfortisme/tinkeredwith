# tinkeredwith.com

Release notes for the things I've tinkered with. Built with [Astro](https://astro.build), deployed as static assets on Cloudflare Workers.

## Run it

```sh
bun install
bun run dev       # http://localhost:4321, drafts included
bun run build     # static site in dist/, drafts left out
bun run preview   # build, then serve dist/ with wrangler locally
bun run deploy    # build, then wrangler deploy
```

## Writing a post

Add a Markdown file to `src/content/posts/`. The file name is the URL: `my-post.md` → `/releases/my-post/`.

```yaml
---
title: Moved my links site to Cloudflare Workers
summary: One or two sentences, shown under the title and in RSS.
date: 2026-12-12
kind: release        # or: patch (a quick find)
tags: [cloudflare, deploys]
notes:               # the changelog box, all optional
  added: [Static assets deploy, no Worker script]
  fixed: [Config pointed at source, not the build]
  learned: [Add the custom domain last]
revisions:           # corrections after it shipped
  - date: 2026-12-14
    summary: Fixed the compatibility date   # title on /patches (optional)
    note: Fixed the compatibility date in the example. Thanks to Sam for the catch.
draft: false
---
```

The three `example-*.md` posts are drafts that only show in dev. Delete them when the first real post goes in.

## How versions are worked out

Versions are never typed by hand. `src/lib/versions.ts` sorts everything by date and counts:

| Change                              | Bump  | Example         |
| ----------------------------------- | ----- | --------------- |
| `kind: release`                     | minor | 1.4.0 → 1.5.0   |
| `kind: patch`                       | patch | 1.4.0 → 1.4.1   |
| an entry under a post's `revisions` | patch | 1.4.1 → 1.4.2   |

The first thing shipped is `1.0.0`. The major number is `major` in `src/site.config.ts`; bump it for a redesign. Back-dating a post renumbers everything after it.

## Where things live

| File                      | What it holds                                                 |
| ------------------------- | ------------------------------------------------------------- |
| `src/site.config.ts`      | Name, links, repo, About-page facts, optional photo           |
| `src/data/roadmap.ts`     | Roadmap columns; `unreleased` also feeds the home-page strip   |
| `src/content.config.ts`   | Post frontmatter schema                                       |
| `src/styles/global.css`   | Colours, fonts and shared pieces                              |
| `wrangler.jsonc`          | Workers deploy (assets only, 404 page wired up)               |

## Deploying

`wrangler.jsonc` serves `dist/` with no Worker script. For Workers Builds, set the build command to `bun run build` and the deploy command to `npx wrangler deploy`. Once tinkeredwith.com is on Cloudflare, uncomment the `routes` block in `wrangler.jsonc`.

## License

- **Code:** [MIT](LICENSE)
- **Writing** (`src/content/` and `public/files/`): [CC BY 4.0](LICENSE-CONTENT). Reuse it however you like, with credit to David Harrison and a link to tinkeredwith.com.
