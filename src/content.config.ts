import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const cources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cources' }),
  schema: z.object({
    title: z.string(),
    ogTitle: z.string(),
    ogImage: z.string(),
    description: z.string(),
    ogDescription: z.string(),
    image: z.string(),
    price: z.string(),
    duration: z.string(),
    groupSize: z.string(),
    targetAudience: z.string(),
    boardStiff: z.string(),
    bootsStiff: z.string(),
    star: z.string(),
  }),
});

const videoCources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/video-cources' }),
  schema: z.object({
    title: z.string(),
    ogTitle: z.string(),
    ogImage: z.string(),
    description: z.string(),
    ogDescription: z.string(),
    headerSub: z.string().optional(),
    headerTitle: z.string(),
    headerDesc: z.string().optional(),
    lessons: z.array(
      z.object({
        num: z.number(),
        title: z.string(),
        desc: z.string(),
        videoId: z.string(),
      })
    ),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    ogTitle: z.string(),
    ogImage: z.string(),
    description: z.string(),
    ogDescription: z.string(),
    headerTitle: z.string().optional(),
    image: z.string().optional(),
    order: z.number().optional(),
    date: z.coerce.date().optional(),
  }),
});

export const collections = { cources, videoCources, blog };