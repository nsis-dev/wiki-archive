import { posix, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Adapts the Markdown in content/, written to be read on GitHub, to the site.
 * @param {string} base
 */
export default function wiki(base) {
	/** Site path for a relative link in the file at `fileURL`. */
	const resolve = (href, fileURL) => {
		if (!fileURL || /^([a-z]+:|\/|#)/i.test(href)) return href;
		const [file, hash] = href.split('#');
		const from = relative(process.cwd(), fileURLToPath(fileURL)).split(sep).join('/');
		const target = posix.join(posix.dirname(from), decodeURIComponent(file));
		// links to public/ are files, links into content/ are pages
		const path = target.startsWith('public/') ? target.slice(7) : posix.dirname(target.slice(8));
		return base + encodeURI(path) + (hash ? `#${hash}` : '');
	};

	const rewrite = (node, ctx) => ctx.setProperty(node, 'url', resolve(node.url, ctx.fileURL));

	return {
		name: 'wiki',
		// Starlight renders the title itself; every file starts with it
		heading(node, ctx) {
			if (node.depth !== 1 || ctx.data.hasTitle) return;
			ctx.data.hasTitle = true;
			ctx.removeNode(node);
		},
		link: rewrite,
		image: rewrite,
		definition: rewrite,
		html(node, ctx) {
			const value = node.value.replace(
				/(<(?:a|img)\b[^>]*?\s(?:href|src)=")([^"]*)"/gi,
				(_, start, href) => `${start}${resolve(href, ctx.fileURL)}"`,
			);
			if (value !== node.value) ctx.setProperty(node, 'value', value);
		},
	};
}
