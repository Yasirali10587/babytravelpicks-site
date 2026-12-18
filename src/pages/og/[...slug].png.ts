import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { ogImage } from '../../lib/og';

// /og/default.png and /og/<article-slug>.png, generated at build time.
export const getStaticPaths = (async () => {
  const articles = await getCollection('articles');
  return [
    { params: { slug: 'default' }, props: { title: 'Baby travel gear, explained calmly', kicker: 'Guides for new parents' } },
    ...articles.map((a) => ({ params: { slug: a.id }, props: { title: a.data.title, kicker: 'Baby travel guide' } })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await ogImage({ title: props.title, kicker: props.kicker });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
