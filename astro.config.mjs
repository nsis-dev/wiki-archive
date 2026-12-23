// @ts-check
import { readdir, rename } from 'node:fs/promises';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import wiki from './src/wiki.json' with { type: 'json' };

// GitHub Actions sets GITHUB_REPOSITORY to "owner/repo"; locally the site is served from "/"
const [owner, repo] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const isUserSite = repo?.toLowerCase() === `${owner}.github.io`.toLowerCase();

const base = repo && !isUserSite ? `/${repo}` : '/';
const redirects = new Set(Object.keys(wiki.redirects));

// Astro writes "?" and "#" in a page name as %3F and %23 in the file name, which a server would not find
const restoreNames = {
	name: 'restore-names',
	hooks: {
		'astro:build:done': async ({ dir }) => {
			for (const file of await readdir(dir, { recursive: true })) {
				if (/%(3F|23)/.test(file)) {
					await rename(new URL(encodeURIComponent(file).replaceAll('%2F', '/'), dir), new URL(encodeURIComponent(file.replaceAll('%3F', '?').replaceAll('%23', '#')).replaceAll('%2F', '/'), dir));
				}
			}
		},
	},
};

// https://astro.build/config
export default defineConfig({
	site: owner ? `https://${owner}.github.io` : undefined,
	base,
	// serve pages at the wiki's own paths: /Title, not /Title/
	build: { format: 'file' },
	trailingSlash: 'never',
	integrations: [
		restoreNames,
		sitemap({
			// leave the redirect pages out
			filter: (page) => !redirects.has(decodeURIComponent(new URL(page).pathname).slice(base.replace(/\/?$/, '/').length)),
		}),
	],
});
