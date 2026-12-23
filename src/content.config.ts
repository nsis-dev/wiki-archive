import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
	wiki: defineCollection({
		loader: glob({
			base: '.',
			pattern: ['Examples/*/README.md', 'FAQ/Readme.md', 'History/Readme.md'],
			// keep folder names as URLs: /FAQ/, /History/, /Examples/<name>/
			generateId: ({ entry }) => entry.replace(/\/readme\.md$/i, ''),
		}),
	}),
};
