import { getCollection } from 'astro:content';
import { CATEGORIES } from './site';

/** All articles, newest first. */
export async function getArticles() {
  return (await getCollection('articles')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Only topics that have at least one article. Every menu, grid, sitemap entry and page
 * is built from this list, so an empty topic never shows up. Add an article to a topic
 * and it appears everywhere by itself.
 */
export async function getActiveCategories() {
  const articles = await getArticles();
  return CATEGORIES.filter((c) => articles.some((a) => a.data.category === c.slug));
}
