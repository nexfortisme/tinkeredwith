import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';

export type Post = CollectionEntry<'posts'>;

/**
 * Every change to the site, in the order it shipped.
 *  - release    → a new post (minor bump: 1.4.0 → 1.5.0)
 *  - find       → a patch post (patch bump: 1.4.0 → 1.4.1)
 *  - correction → a revision to an existing post (patch bump)
 */
export type ShipEvent =
  | { type: 'release' | 'find'; date: Date; version: string; post: Post }
  | { type: 'correction'; date: Date; version: string; post: Post; note: string; summary?: string };

export interface PostInfo {
  post: Post;
  /** Version the post first shipped as. */
  version: string;
  /** Latest version that touched the post (the last correction, or `version`). */
  current: string;
  /** Corrections, oldest first, each with its own version. */
  corrections: Extract<ShipEvent, { type: 'correction' }>[];
  /** Date of the last correction, if any. */
  patchedOn?: Date;
}

export interface Changelog {
  /** Newest first. */
  events: ShipEvent[];
  /** Published posts, newest first. */
  posts: PostInfo[];
  byId: Map<string, PostInfo>;
  latest?: ShipEvent;
}

const showDrafts = import.meta.env.DEV;

let cache: Promise<Changelog> | undefined;

export function getChangelog(): Promise<Changelog> {
  // Cache in production builds only, so edits show up immediately in dev.
  if (!cache || import.meta.env.DEV) cache = build();
  return cache;
}

async function build(): Promise<Changelog> {
  const all = await getCollection('posts', ({ data }) => showDrafts || !data.draft);

  type Pending =
    | { type: 'release' | 'find'; date: Date; post: Post }
    | { type: 'correction'; date: Date; post: Post; note: string; summary?: string };

  const pending: Pending[] = [];
  for (const post of all) {
    pending.push({ type: post.data.kind === 'patch' ? 'find' : 'release', date: post.data.date, post });
    for (const r of post.data.revisions) {
      pending.push({ type: 'correction', date: r.date, post, note: r.note, summary: r.summary });
    }
  }

  // Oldest first. Same day: originals before corrections, then by file name, so order is stable.
  pending.sort(
    (a, b) =>
      a.date.getTime() - b.date.getTime() ||
      Number(a.type === 'correction') - Number(b.type === 'correction') ||
      a.post.id.localeCompare(b.post.id),
  );

  let minor = -1;
  let patch = 0;
  const events: ShipEvent[] = [];
  for (const p of pending) {
    if (minor < 0) {
      minor = 0;
      patch = 0; // the very first thing shipped is x.0.0
    } else if (p.type === 'release') {
      minor += 1;
      patch = 0;
    } else {
      patch += 1;
    }
    events.push({ ...p, version: `${site.major}.${minor}.${patch}` } as ShipEvent);
  }

  const byId = new Map<string, PostInfo>();
  for (const e of events) {
    if (e.type === 'correction') {
      const info = byId.get(e.post.id)!;
      info.corrections.push(e);
      info.current = e.version;
      info.patchedOn = e.date;
    } else {
      byId.set(e.post.id, { post: e.post, version: e.version, current: e.version, corrections: [] });
    }
  }

  events.reverse();
  const posts = events
    .filter((e) => e.type !== 'correction')
    .map((e) => byId.get(e.post.id)!);

  return { events, posts, byId, latest: events[0] };
}

/** 2026-12-12. Dates in frontmatter are UTC midnight, so format in UTC. */
export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** 12-14 */
export function shortDate(d: Date): string {
  return isoDate(d).slice(5);
}

export function postUrl(post: Post): string {
  return `/releases/${post.id}/`;
}

/** Path of the post's source file in the repo, for GitHub links. */
export function postFile(post: Post): string {
  return post.filePath ?? `src/content/posts/${post.id}.md`;
}

/** "Job Search" → "job-search". Tags match by slug, so case and spacing don't split them. */
export function tagSlug(tag: string): string {
  return (
    tag
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'tag'
  );
}

export function tagUrl(tag: string): string {
  return `/tags/${tagSlug(tag)}/`;
}

export interface TagInfo {
  slug: string;
  /** Display name, as first written in a post's frontmatter. */
  name: string;
  /** Posts with this tag, newest first. */
  posts: PostInfo[];
}

/** Every tag in use, most-used first, then by name. */
export async function getTags(): Promise<TagInfo[]> {
  const log = await getChangelog();
  const bySlug = new Map<string, TagInfo>();
  for (const info of log.posts) {
    for (const name of info.post.data.tags) {
      const slug = tagSlug(name);
      let tag = bySlug.get(slug);
      if (!tag) bySlug.set(slug, (tag = { slug, name, posts: [] }));
      if (!tag.posts.includes(info)) tag.posts.push(info);
    }
  }
  return [...bySlug.values()].sort(
    (a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name),
  );
}
