import type { CollectionEntry } from 'astro:content';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

type Post = CollectionEntry<'articles'>;

/** Everything the blog search looks at, in lower case. */
export const postSearch = ({ data }: Post) => [data.title, data.description, data.topic, ...data.tags].join(' ').toLowerCase();

/** Small copy of the cover (800×450) when there is one, else the cover itself. */
export const postThumb = (post: Post) => {
  const thumb = `/images/writing/thumbs/${post.id}.webp`;
  return existsSync(join(process.cwd(), 'public', thumb)) ? thumb : post.data.image;
};
