import { readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { docsSchema } from '@astrojs/starlight/schema';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const files = glob({
	base: './content',
	pattern: ['*/*/README.md', '*/Readme.md'],
	// ids are folders in content/, and the site paths follow them
	generateId: ({ entry }) => posix.dirname(entry),
});

export const collections = {
	docs: defineCollection({
		// the files have no frontmatter (for GitHub), so take the title from the heading
		loader: {
			name: 'wiki',
			load: (context) =>
				files.load({
					...context,
					parseData: (props) => {
						const title = readFileSync(props.filePath!, 'utf8').match(/^# (.+)$/m)?.[1] ?? props.id;
						return context.parseData({ ...props, data: { title, ...props.data } });
					},
				}),
		},
		schema: docsSchema(),
	}),
};
