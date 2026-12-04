import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per project. All human-readable fields are localised
 * in the frontmatter as `{ pl, en }` – this is the single i18n approach
 * used for project content. The Markdown body is not rendered.
 */
const localized = z.object({ pl: z.string(), en: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    slug: z.string(),
    title: localized,
    /** File name shown in the card tab and explorer, e.g. `beeco.uproject`. */
    file: z.string(),
    status: z.enum(['released', 'in-progress', 'planned', 'open-source']),
    /** Optional qualifier next to the status badge, e.g. "prototype". */
    statusNote: localized.optional(),
    platform: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    /** One sentence: what the project is. */
    summary: localized,
    role: localized,
    challenges: z
      .array(z.object({ challenge: localized, solution: localized }))
      .default([]),
    credits: localized.optional(),
    /** YouTube video ID (lite embed). Empty = placeholder. */
    video: z.string().default(''),
    /** Short muted loop for card hover (local .webm/.mp4). */
    preview: z.string().optional(),
    /** Static thumbnail; falls back to a generated placeholder. */
    poster: z.string().optional(),
    gallery: z.array(z.object({ src: z.string(), alt: localized })).default([]),
    links: z
      .object({
        github: z.string().default(''),
        apk: z.string().default(''),
        youtube: z.string().default(''),
      })
      .default({ github: '', apk: '', youtube: '' }),
    order: z.number(),
    featured: z.boolean().default(false),
    updated: z.coerce.date(),
  }),
});

export const collections = { projects };
