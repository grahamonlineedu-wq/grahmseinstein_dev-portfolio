import { defineCollection, z } from 'astro:content';

const games = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    status: z.enum(['wip', 'released', 'concept']),
    cover: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    repoUrl: z.string().url().optional(),
  }),
});

export const collections = { games };
