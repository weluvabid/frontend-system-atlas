import test from 'node:test';
import assert from 'node:assert/strict';
import {
  orderDomainArticles,
  articleHref,
  rankSearchResults,
  validateArticleGraph,
  withBase,
} from '../src/lib/atlas.ts';

const article = (id, overrides = {}) => ({
  id,
  slug: id,
  title: id.replaceAll('-', ' '),
  domain: 'foundations',
  summary: 'A sufficiently descriptive summary for this test article.',
  difficulty: 'foundation',
  minutes: 5,
  tags: ['runtime'],
  prerequisites: [],
  related: [],
  featured: false,
  ...overrides,
});

test('article graph accepts valid relationships', () => {
  assert.doesNotThrow(() =>
    validateArticleGraph([
      article('execution-context'),
      article('closures', { prerequisites: ['execution-context'] }),
    ]),
  );
});

test('article graph rejects duplicate immutable ids', () => {
  assert.throws(
    () => validateArticleGraph([article('same-id'), article('same-id')]),
    /Duplicate article id/,
  );
});

test('article graph rejects missing and self references', () => {
  assert.throws(
    () => validateArticleGraph([article('a', { related: ['missing'] })]),
    /unknown article/,
  );
  assert.throws(
    () => validateArticleGraph([article('a', { prerequisites: ['a'] })]),
    /cannot reference itself/,
  );
});

test('article graph rejects prerequisite cycles', () => {
  assert.throws(
    () =>
      validateArticleGraph([
        article('a', { prerequisites: ['b'] }),
        article('b', { prerequisites: ['a'] }),
      ]),
    /Prerequisite cycle/,
  );
});

test('article graph rejects duplicate relationship ids', () => {
  assert.throws(
    () => validateArticleGraph([article('a', { related: ['b', 'b'] }), article('b')]),
    /duplicate related/,
  );
});

test('search ranks title matches above body-only matches and is deterministic', () => {
  const documents = [
    { ...article('body-hit'), searchableText: 'The event loop schedules tasks.' },
    {
      ...article('event-loop'),
      title: 'How does the event loop work?',
      searchableText: 'A browser runtime concept.',
    },
  ];
  const results = rankSearchResults(documents, 'event loop');

  assert.equal(results[0].id, 'event-loop');
});

test('search handles whitespace and empty queries', () => {
  assert.deepEqual(rankSearchResults([], '   '), []);
  assert.deepEqual(rankSearchResults([], 'event loop'), []);
});

test('search rejects invalid limits instead of silently changing behavior', () => {
  assert.throws(() => rankSearchResults([], 'query', 0), RangeError);
  assert.throws(() => rankSearchResults([], 'query', 1.5), RangeError);
});

test('base paths are applied only to internal URLs', () => {
  assert.equal(
    withBase('/search-index.json', '/frontend-system-atlas/'),
    '/frontend-system-atlas/search-index.json',
  );
  assert.equal(withBase('/', '/frontend-system-atlas/'), '/frontend-system-atlas/');
  assert.equal(
    withBase('https://example.com/docs', '/frontend-system-atlas/'),
    'https://example.com/docs',
  );
});

test('article URLs are derived from immutable IDs, never loader slugs', () => {
  assert.equal(
    articleHref('execution-context-and-call-stack'),
    '/articles/execution-context-and-call-stack/',
  );
  assert.throws(() => articleHref('nested/path'), /Invalid article id/);
});

test('domain reading order is stable and shared by listings and article navigation', () => {
  const articles = [
    article('z-intermediate', { difficulty: 'intermediate', title: 'Zeta' }),
    article('b-foundation', { difficulty: 'foundation', title: 'Beta' }),
    article('a-foundation', { difficulty: 'foundation', title: 'Alpha' }),
    article('a-advanced', { difficulty: 'advanced', title: 'Advanced' }),
  ];

  assert.deepEqual(
    orderDomainArticles(articles).map(({ id }) => id),
    ['a-foundation', 'b-foundation', 'z-intermediate', 'a-advanced'],
  );
  assert.deepEqual(
    articles.map(({ id }) => id),
    ['z-intermediate', 'b-foundation', 'a-foundation', 'a-advanced'],
  );
});
