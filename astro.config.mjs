// @ts-check
import { readdirSync } from 'node:fs';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import dent from '@nsis/astro-dent';
import { defineConfig } from 'astro/config';
import wiki from './src/markdown.mjs';

// GitHub Actions sets GITHUB_REPOSITORY to "owner/repo"; locally the site is served from "/"
const [owner, repo] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const isUserSite = repo?.toLowerCase() === `${owner}.github.io`.toLowerCase();
const base = repo && !isUserSite ? `/${repo}` : '/';

// the menu of nsis.sourceforge.io, as far as we have the pages
const page = (title, label = title) => ({ label, slug: `Pages/${title}` });
const index = (folder, label = folder) => ({ label, slug: folder });
const listed = ['Examples', 'FAQ', 'History', 'Plugins', 'Tutorials'];
const categories = readdirSync('./content', { withFileTypes: true })
	.filter((entry) => entry.isDirectory() && !listed.includes(entry.name))
	.map((entry) => entry.name)
	.sort();

const sidebar = [
	page('Features'),
	page('Screenshots'),
	page('NSIS 2'),
	page('License'),
	{
		label: 'Support',
		items: [page('Community'), index('FAQ'), page('Bug Reports'), page('Requests')],
	},
	{
		label: 'Developer Center',
		items: [page('Developer Center', 'Overview'), index('Plugins'), index('Tutorials'), index('Examples')],
	},
	{
		label: 'Download',
		items: [page('Download'), page('Special Builds'), page('Development Files'), index('History', 'Version History')],
	},
	page('Users'),
	page('Contact'),
	{ label: 'Categories', collapsed: true, items: categories.map((folder) => index(folder)) },
];

// https://astro.build/config
export default defineConfig({
	site: owner ? `https://${owner}.github.io` : undefined,
	base,
	markdown: {
		processor: satteri({ mdastPlugins: [wiki(base.replace(/\/?$/, '/'))] }),
	},
	integrations: [
		dent(),
		starlight({
			title: 'NSIS Wiki Archive',
			sidebar,
			customCss: ['./src/styles.css'],
			markdown: { processedDirs: ['./content/'] },
		}),
		sitemap(),
	],
});
