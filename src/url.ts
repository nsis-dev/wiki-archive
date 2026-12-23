import wiki from './wiki.json';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Site URL of a repository file, optionally with a #fragment. */
export function url(target: string) {
	const [file, hash] = target.split('#');
	const path = file.startsWith('public/') ? file.slice('public/'.length) : (wiki.pages as Record<string, string>)[file];
	if (file && path === undefined) return undefined;
	const encoded = encodeURI(path ?? '').replace(/\?/g, '%3F').replace(/#/g, '%23');
	return base + encoded + (hash ? `#${hash}` : '');
}
