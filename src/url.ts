import { posix } from 'node:path';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Site URL of a page, from its path in content/. */
export const url = (id: string) => base + encodeURI(posix.dirname(id));
