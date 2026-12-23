import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
	wiki: defineCollection({
		loader: glob({
			base: './content',
			pattern: ['Examples/*/README.md', 'FAQ/Readme.md', 'History/Readme.md', 'Pages/*/README.md'],
			// ids are paths in content/, and the site paths follow them
			generateId: ({ entry }) => entry,
		}),
	}),
};
