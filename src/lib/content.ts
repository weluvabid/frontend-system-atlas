import type { CollectionEntry } from 'astro:content';
import type { ArticleSummary } from '@lib/atlas';
import { validateArticleGraph } from '@lib/atlas';

export type ArticleEntry = CollectionEntry<'articles'>;

export function toArticleSummary(entry: ArticleEntry): ArticleSummary {
  return {
    id: entry.data.id,
    slug: entry.data.id,
    title: entry.data.title,
    domain: entry.data.domain,
    summary: entry.data.summary,
    difficulty: entry.data.difficulty,
    minutes: entry.data.minutes,
    tags: entry.data.tags,
    searchTerms: entry.data.searchTerms,
    prerequisites: entry.data.prerequisites,
    related: entry.data.related,
    featured: entry.data.featured,
  };
}

export function assertValidArticleGraph(entries: readonly ArticleEntry[]): ArticleSummary[] {
  const summaries = entries.map(toArticleSummary);

  validateArticleGraph(summaries);

  return summaries;
}
