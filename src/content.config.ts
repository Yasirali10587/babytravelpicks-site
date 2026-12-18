import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './lib/site';

const quickPick = z.object({
  label: z.string(),           // e.g. "Best for airports"
  name: z.string(),            // product name
  link: z.string(),            // affiliate link (AMAZON_LINK_xxx until you have one)
  summary: z.string().optional(),
  image: z.string().optional(),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(170, 'Keep descriptions under 170 characters for Google.'),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      category: z.enum(CATEGORY_SLUGS),
      // Image file inside src/assets, e.g. ../../assets/heroes/my-article.jpg
      heroImage: image(),
      heroImageAlt: z.string().min(5, 'Write real alt text for the hero image.'),
      // Photo credit (shown on the article and on /credits/). Leave out for your own pictures.
      heroCredit: z.object({
        author: z.string(),
        authorUrl: z.string().url(),
        source: z.enum(['Unsplash', 'Pexels']),
        url: z.string().url(),
      }).optional(),
      // Optional extras
      quickPicks: z.array(quickPick).max(3).optional(),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
      // true for "best X" guides: adds ItemList schema built from quickPicks
      bestOfList: z.boolean().default(false),
    }),
});

export const collections = { articles };
