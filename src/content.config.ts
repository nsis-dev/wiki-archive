import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
	wiki: defineCollection({
		loader: glob({
			base: './content',
			pattern: [
				'Examples/*/README.md',
				'FAQ/Readme.md',
				'History/Readme.md',
				'Pages/**/*.md',
				'Index/README.md',
				'Files.md',
			],
			// ids are paths in content/; src/wiki.json maps them to wiki paths
			generateId: ({ entry }) => entry,
		}),
	}),
};
