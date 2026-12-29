import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

/** "en/hello-world" -> "hello-world" */
export const slugOf = (post: Post) => post.id.split('/').slice(1).join('/');
export const langOf = (post: Post) => post.id.split('/')[0] as Lang;

/** Posts for a language, newest first. Drafts are visible in dev only. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection(
    'blog',
    (p) => langOf(p) === lang && (import.meta.env.PROD ? !p.data.draft : true),
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
