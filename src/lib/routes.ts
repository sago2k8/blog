import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { localePath, ui, type Lang } from '../i18n/ui';
import { getPosts, langOf, slugOf } from './posts';

/** getStaticPaths body for /posts/[...slug] and /es/posts/[...slug]. */
export async function postPaths(lang: Lang) {
  const other: Lang = lang === 'en' ? 'es' : 'en';
  const all = await getCollection('blog');
  const translated = new Set(all.filter((p) => langOf(p) === other).map(slugOf));
  const posts = await getPosts(lang);
  return posts.map((post) => {
    const slug = slugOf(post);
    return {
      params: { slug },
      props: {
        post,
        translationPath: translated.has(slug) ? localePath(other, `/posts/${slug}/`) : undefined,
      },
    };
  });
}

/** RSS feed for one language. */
export async function rssFeed(lang: Lang, context: APIContext) {
  const posts = await getPosts(lang);
  return rss({
    title: ui[lang]['site.title'],
    description: ui[lang]['site.description'],
    site: context.site!,
    customData: `<language>${lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: localePath(lang, `/posts/${slugOf(post)}/`),
    })),
  });
}
