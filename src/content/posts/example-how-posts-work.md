---
title: 'Example: how posts work on this site'
summary: A sample release so the layout has something in it. Delete it, or flip draft to false once it's real.
date: 2026-12-13
kind: release
tags: [meta, astro]
notes:
  added:
    - Versions worked out from post dates
  fixed:
    - Nothing yet, it's the first one
  learned:
    - Frontmatter can do a lot of the work
revisions:
  - date: 2026-12-14
    summary: Clarified how corrections bump the version
    note: Rewrote the corrections section after realising it described the old behaviour.
draft: true
---

This is an example post. It only shows up when you run `bun run dev`. The production build skips anything with `draft: true`.

## Where posts live

Each post is a Markdown file in `src/content/posts/`. The file name becomes the URL, so this one is at `/releases/example-how-posts-work/`.

## The frontmatter

```yaml
title: Moved my links site to Cloudflare Workers
summary: One or two sentences for the top of the post and for RSS.
date: 2026-12-12
kind: release # or: patch
tags: [cloudflare, deploys]
notes: # the changelog box, all optional
  added: [Static assets deploy, no Worker script]
  fixed: [Config pointed at source, not the build]
  learned: [Add the custom domain last]
```

## How the version gets picked

You never type a version. The site sorts everything by date and counts:

- a **release** bumps the minor number: 1.4.0 → 1.5.0
- a **patch** post bumps the last number: 1.4.0 → 1.4.1
- a **correction** (an entry under `revisions`) also bumps the last number

The major number lives in `src/site.config.ts`. Bump it when the site gets a redesign.

> A side effect worth knowing: back-dating a post renumbers everything after it. That's fine while the site is young, but pick dates honestly once people link to versions.
