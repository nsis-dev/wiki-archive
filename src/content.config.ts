import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
	wiki: defineCollection({
		loader: glob({
			base: '.',
			pattern: ['Examples/*/README.md', 'FAQ/Readme.md'],
			// keep folder names as URLs: /FAQ/, /Examples/<name>/
			generateId: ({ entry }) => entry.replace(/\/readme\.md$/i, ''),
		}),
	}),
};
