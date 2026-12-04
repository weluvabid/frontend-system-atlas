import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { assertValidArticleGraph } from '@lib/content';

export const GET: APIRoute = async () => {
  const entries = await getCollection('articles');
  const summaries = assertValidArticleGraph(entries);
  const byId = new Map(summaries.map((article) => [article.id, article]));
  const documents = entries.map((entry) => {
    const article = byId.get(entry.data.id);

    if (!article) {
      throw new Error(`Validated article ${entry.data.id} disappeared from the index`);
    }

    return {
      ...article,
      searchableText: entry.body,
    };
  });

  return new Response(JSON.stringify({ version: 1, documents }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
