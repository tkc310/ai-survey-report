import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const reports = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './reports',
    retainBody: true,
    generateId: ({ entry }) => entry.replace(/\.md$/i, '').replaceAll('\\', '/'),
  }),
});

export const collections = { reports };
