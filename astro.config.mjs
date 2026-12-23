// @ts-check
import sitemap from '@astrojs/sitemap';
import dent from '@nsis/astro-dent';
import { defineConfig } from 'astro/config';

// GitHub Actions sets GITHUB_REPOSITORY to "owner/repo"; locally the site is served from "/"
const [owner, repo] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const isUserSite = repo?.toLowerCase() === `${owner}.github.io`.toLowerCase();

// https://astro.build/config
export default defineConfig({
	site: owner ? `https://${owner}.github.io` : undefined,
	base: repo && !isUserSite ? `/${repo}` : '/',
	integrations: [dent(), sitemap()],
});
