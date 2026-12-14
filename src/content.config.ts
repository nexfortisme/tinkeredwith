import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // One or two sentences. Shown under the title and in RSS.
    summary: z.string(),
    // Publish date. Versions are assigned in date order.
    date: z.coerce.date(),
    // release = a full write-up (bumps the minor version).
    // patch   = a quick find too short for a release (bumps the patch version).
    kind: z.enum(['release', 'patch']).default('release'),
    tags: z.array(z.string()).default([]),
    // The changelog box at the top of a release. All optional.
    notes: z
      .object({
        added: z.array(z.string()).default([]),
        fixed: z.array(z.string()).default([]),
        learned: z.array(z.string()).default([]),
      })
      .optional(),
    // Corrections to a post after it shipped. Each one is a patch release.
    revisions: z
      .array(
        z.object({
          date: z.coerce.date(),
          note: z.string(),
          // Optional short line for the patches list. Falls back to the note.
          summary: z.string().optional(),
        }),
      )
      .default([]),
    // Drafts show up in `dev` and are left out of the production build.
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
