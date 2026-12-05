import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const galleries = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/galleries' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short label used in navigation */
      navLabel: z.string(),
      order: z.number(),
      intro: z.string(),
      /** Meta description for search engines */
      description: z.string(),
      cover: image(),
      coverAlt: z.string(),
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .min(1),
    }),
});

export const collections = { galleries };
