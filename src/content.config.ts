import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    label: z.string(), // platform + status, e.g. "Google Play · Android"
    summary: z.string(),
    role: z.string(),
    problem: z.string(),
    solution: z.string(),
    highlights: z.array(z.string()).min(1),
    flow: z.array(z.tuple([z.string(), z.string()])).default([]),
    shotAlts: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
