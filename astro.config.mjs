// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Actions sets GITHUB_REPOSITORY to "owner/repo"; locally the site is served from "/"
const [owner, repo] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const isUserSite = repo?.toLowerCase() === `${owner}.github.io`.toLowerCase();

// https://astro.build/config
export default defineConfig({
	site: owner ? `https://${owner}.github.io` : undefined,
	base: repo && !isUserSite ? `/${repo}` : '/',
	// pages link to each other with relative "../Name/" paths
	trailingSlash: 'always',
});
