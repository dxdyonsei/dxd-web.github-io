import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const members = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/members' }),
  schema: z.object({
    name: z.string(),
    nameKo: z.string().optional(),
    role: z.enum(['phd', 'integrated', 'ms', 'postdoc', 'intern', 'staff']),
    status: z.enum(['current', 'alumni']).default('current'),
    order: z.number().default(100),
    photo: z.string().optional(),
    topic: z.string().optional(),
    email: z.string().optional(),
    currentPosition: z.string().optional(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    date: z.coerce.date(),
    tag: z.enum(['paper', 'event', 'award', 'people', 'etc']).default('etc'),
    link: z.string().optional(),
  }),
});

const software = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/software' }),
  schema: z.object({
    name: z.string(),
    year: z.string(),
    summary: z.string(),
    summaryEn: z.string(),
    platform: z.string().optional(),
    github: z.string().optional(),
    paper: z.string().optional(),
    demo: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    no: z.string(),
    title: z.string(),
    titleKo: z.string(),
    tag: z.string(),
    summary: z.string(),
    summaryEn: z.string(),
    image: z.string(),
    order: z.number().default(100),
    keywords: z.array(z.string()).default([]),
    publications: z.array(z.string()).default([]),
    software: z.array(z.string()).default([]),
    link: z.string().optional(),
    gallery: z.array(z.object({ src: z.string(), caption: z.string(), captionEn: z.string().optional() })).default([]),
  }),
});

export const collections = { members, news, software, projects };
