import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';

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

const files = await findMdxFiles(contentRoot);
const articles = await Promise.all(
  files.map(async (path) => ({
    path,
    body: (await readFile(path, 'utf8')).replace(/^---[\s\S]*?---\s*/u, ''),
  })),
);

test('article section headings are unique within each article', () => {
  for (const { body, path } of articles) {
    const headings = [...body.matchAll(/^##\s+(.+)$/gmu)].map((match) => match[1].trim());

    assert.equal(new Set(headings).size, headings.length, `${path}: duplicate section heading`);
  }
});

test('architecture diagrams use the shared component and resolve from their article', async () => {
  const diagramArticles = articles.filter(({ body }) => body.includes('<ArchitectureDiagram'));

  assert.ok(
    diagramArticles.length >= 8,
    'the catalogue should use diagrams where flows benefit from them',
  );

  for (const { body, path } of diagramArticles) {
    const match = body.match(/import ArchitectureDiagram from ['"]([^'"]+)['"]/u);

    assert.ok(match, `${path}: missing diagram import`);
    await assert.doesNotReject(() => readFile(resolve(dirname(path), match[1]), 'utf8'));
    assert.equal(
      (body.match(/<ArchitectureDiagram/g) ?? []).length,
      1,
      `${path}: expected one clear diagram`,
    );
    assert.match(body, /nodes=\{\[/u, `${path}: diagram needs nodes`);
    assert.match(body, /edges=\{\[/u, `${path}: diagram needs edges`);
  }
});

test('diagram connectors move labels that do not fit into a numbered legend', async () => {
  const component = await readFile(
    join(process.cwd(), 'src/components/article/ArchitectureDiagram.astro'),
    'utf8',
  );

  assert.match(component, /segmentLength/u, 'connector labels must account for available space');
  assert.match(component, /inlineLabel/u, 'short labels may remain on connectors when they fit');
  assert.match(component, /diagram-edge-number/u, 'long labels need numbered connector markers');
  assert.match(component, /diagram-edge-legend/u, 'numbered connectors need readable descriptions');
  assert.match(component, /flex-wrap:\s*wrap/u, 'the legend must wrap instead of compressing text');
});

test('numbered connector markers contrast with the diagram background', async () => {
  const component = await readFile(
    join(process.cwd(), 'src/components/article/ArchitectureDiagram.astro'),
    'utf8',
  );

  assert.match(component, /\.diagram-edge-number circle\s*\{[^}]*fill:\s*var\(--muted\)/su);
  assert.match(component, /\.diagram-edge-number circle\s*\{[^}]*stroke:\s*var\(--foreground\)/su);
  assert.match(component, /\.diagram-edge-number text\s*\{[^}]*fill:\s*var\(--foreground\)/su);
  assert.match(component, /\.diagram-edge-legend-number\s*\{[^}]*background:\s*var\(--muted\)/su);
});

test('numbered connector markers sit below arrows without obscuring the connector', async () => {
  const component = await readFile(
    join(process.cwd(), 'src/components/article/ArchitectureDiagram.astro'),
    'utf8',
  );

  assert.match(
    component,
    /geometry\.labelY \+ 22/u,
    'number markers must be offset below the arrow',
  );
  assert.match(
    component,
    /diagram-edge-number-guide/u,
    'markers should be connected with a subtle guide',
  );
  assert.match(component, /geometry\.labelY \+ 3\} V \$\{geometry\.labelY \+ 10/u);
});
