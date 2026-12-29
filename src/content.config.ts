import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string().min(5),
      description: z.string().min(10),
      category: z.enum(['insights', 'lab']),
      lang: z.enum(['id', 'en']).default('id'),
      draft: z.boolean().default(true),
      publishedAt: z.coerce.date().optional(),
      updatedAt: z.coerce.date().optional(),
    })
    .refine((data) => data.draft || data.publishedAt instanceof Date, {
      message: 'Published articles (draft: false) must define a real publishedAt date.',
      path: ['publishedAt'],
    }),
});

export const collections = { blog };
