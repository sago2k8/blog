import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

/** "en/hello-world" -> "hello-world" */
export const slugOf = (post: Post) => post.id.split('/').slice(1).join('/');
export const langOf = (post: Post) => post.id.split('/')[0] as Lang;

/** Minutes to read at ~220 wpm, ignoring code blocks (they're skimmed, not read). */
export function readingMinutes(post: Post) {
  const prose = (post.body ?? '').replace(/```[\s\S]*?```/g, ' ');
  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Path of the generated Open Graph image for a post. */
export const ogImagePath = (post: Post) => `/og/${post.id}.png`;

/** Posts for a language, newest first. Drafts are visible in dev only. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection(
    'blog',
    (p) => langOf(p) === lang && (import.meta.env.PROD ? !p.data.draft : true),
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
