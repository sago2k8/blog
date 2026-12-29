import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOgImage, type OgCard } from '../../lib/og';
import { getPosts, readingMinutes, slugOf } from '../../lib/posts';
import { formatDate, ui, type Lang } from '../../i18n/ui';

const LANGS: Lang[] = ['en', 'es'];

export const getStaticPaths = (async () => {
  const paths: { params: { slug: string }; props: { card: OgCard } }[] = [];
  for (const lang of LANGS) {
    // Site-wide card, used by every non-post page.
    paths.push({
      params: { slug: `${lang}/index` },
      props: {
        card: {
          command: 'whoami',
          title: 'Santiago Jimenez Giraldo',
          description: ui[lang]['site.description'],
          byline: lang === 'es' ? 'construyo software' : 'software builder',
          footer: 'A Coruña, Galicia',
        },
      },
    });
    for (const post of await getPosts(lang)) {
      paths.push({
        params: { slug: post.id },
        props: {
          card: {
            command: `cat ${slugOf(post)}.md`,
            title: post.data.title,
            description: post.data.description,
            footer: `${formatDate(post.data.pubDate, lang)} · ${readingMinutes(post)} ${ui[lang]['post.minutes']}`,
          },
        },
      });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage((props as { card: OgCard }).card);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
