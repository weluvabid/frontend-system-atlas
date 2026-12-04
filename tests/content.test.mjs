import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';
import { ARTICLE_MANIFEST, MAX_TRANSFER_ARTICLES } from '../src/data/article-manifest.ts';
import { domains, featuredArticleIds } from '../src/data/domains.ts';
import { rankSearchResults, validateArticleGraph } from '../src/lib/atlas.ts';

const contentRoot = join(process.cwd(), 'src/content/articles');

async function findMdxFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name);

      if (entry.isDirectory()) {
        return findMdxFiles(path);
      }

      return entry.isFile() && entry.name.endsWith('.mdx') ? [path] : [];
    }),
  );

  return nested.flat();
}

async function readArticle(path) {
  const source = await readFile(path, 'utf8');
  const frontmatter = source.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/u);

  assert.ok(frontmatter, `${path} must have YAML frontmatter`);
  const metadata = parse(frontmatter[1]);

  assert.ok(
    metadata !== null && typeof metadata === 'object' && !Array.isArray(metadata),
    `${path}: frontmatter must be a YAML mapping`,
  );

  return {
    metadata,
    body: source.slice(frontmatter[0].length),
    path,
  };
}

const articles = await Promise.all((await findMdxFiles(contentRoot)).map(readArticle));
const ids = articles.map(({ metadata }) => metadata.id);
const byId = new Map(articles.map(({ metadata }) => [metadata.id, metadata]));
const searchDocuments = articles.map(({ metadata, body }) => ({
  ...metadata,
  slug: metadata.id,
  searchableText: body,
}));

function toGraphNode(metadata) {
  return {
    ...metadata,
    slug: metadata.id,
    searchTerms: metadata.searchTerms ?? [],
    prerequisites: metadata.prerequisites ?? [],
    related: metadata.related ?? [],
  };
}

test('the catalogue uses the five intended areas', () => {
  const actual = new Set(articles.map(({ metadata }) => metadata.domain));

  assert.deepEqual([...actual].sort(), domains.map(({ id }) => id).sort());
  assert.ok(articles.length > 0);
  assert.ok(articles.every(({ body }) => body.trim().length > 1000));
});

test('featured IDs point to articles marked for the homepage', () => {
  for (const id of featuredArticleIds) {
    assert.equal(byId.get(id)?.featured, true, `${id} must be featured`);
  }
});

test('the article manifest covers every stable article ID exactly once', () => {
  assert.equal(ARTICLE_MANIFEST.length, ids.length);
  assert.equal(new Set(ARTICLE_MANIFEST).size, ARTICLE_MANIFEST.length);
  assert.deepEqual([...ARTICLE_MANIFEST].sort(), [...ids].sort());
  assert.ok(ARTICLE_MANIFEST.length <= MAX_TRANSFER_ARTICLES, 'QR transfer has a bounded payload');
});

test('every article has valid metadata and a substantive body', () => {
  assert.equal(new Set(ids).size, articles.length);

  for (const { metadata, body, path } of articles) {
    assert.match(metadata.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/u, `${path}: invalid id`);
    assert.ok(
      metadata.title.length >= 12 && metadata.title.length <= 120,
      `${path}: invalid title`,
    );
    assert.ok(
      metadata.summary.length >= 40 && metadata.summary.length <= 240,
      `${path}: invalid summary`,
    );
    assert.ok(
      domains.some(({ id }) => id === metadata.domain),
      `${path}: invalid area`,
    );
    assert.ok(['foundation', 'intermediate', 'advanced'].includes(metadata.difficulty));
    assert.ok(
      Number.isSafeInteger(metadata.minutes) && metadata.minutes >= 3 && metadata.minutes <= 45,
    );
    assert.ok(
      Array.isArray(metadata.tags) && metadata.tags.length >= 1 && metadata.tags.length <= 8,
    );
    assert.ok(Array.isArray(metadata.searchTerms) && metadata.searchTerms.length <= 12);
    assert.ok(body.includes('## '), `${path}: expected useful section structure`);
  }
});

test('prerequisite and related article references form a valid graph', () => {
  assert.doesNotThrow(() =>
    validateArticleGraph(articles.map(({ metadata }) => toGraphNode(metadata))),
  );

  for (const { metadata } of articles) {
    for (const id of [...(metadata.prerequisites ?? []), ...(metadata.related ?? [])]) {
      assert.ok(byId.has(id), `${metadata.id} references missing article ${id}`);
    }
  }
});

test('representative interview searches find the intended system studies', () => {
  const cases = [
    ['autocomplete search ranking', 'search-and-autocomplete'],
    ['messaging websocket ordering', 'messaging-application'],
    ['enterprise data grid virtualization', 'enterprise-data-grid'],
    ['offline sync outbox', 'offline-first-application'],
    ['booking availability concurrency', 'booking-and-availability'],
    ['spreadsheet dependency graph', 'spreadsheet-application'],
    ['microfrontend deployment', 'microfrontend-architecture'],
  ];

  for (const [query, expected] of cases) {
    assert.equal(
      rankSearchResults(searchDocuments, query, 1)[0]?.id,
      expected,
      `unexpected result for ${query}`,
    );
  }
});
