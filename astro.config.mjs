// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// pages link to each other with relative "../Name/" paths
	trailingSlash: 'always',
});
