import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './lib/site';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170, 'Keep descriptions under 170 characters for Google.'),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(CATEGORY_SLUGS),
    // Path to an image inside /public, for example /images/my-article.jpg
    heroImage: z.string(),
    heroImageAlt: z.string().default(''),
  }),
});

export const collections = { articles };
