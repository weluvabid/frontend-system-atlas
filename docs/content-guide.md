# Content guide

Keep the content model small. Each article should explain a system clearly without being forced into a fixed template.

## Where articles live

```text
src/content/articles/<area>/<article>.mdx
```

The areas are `foundations`, `product-systems`, `realtime-offline`, `editors-platforms` and `interview-practice`. Astro's Content Collections load the files through the glob loader; `src/content.config.ts` owns the schema.

## Frontmatter

Each article has a stable kebab-case `id`, title, area (`domain`), summary, difficulty, estimated reading time, tags, optional search terms, prerequisites, related articles and a featured flag. `src/content.config.ts` is the source of truth for the schema.

Estimate `minutes` from the article's prose at roughly 180 words per minute, rounded up, with a three-minute minimum. Exclude code blocks and frontmatter; do not inflate the estimate for time spent practising an exercise.

IDs are used by routes, search, relationships, reading progress and QR transfer. Treat an ID change as a migration. Append new IDs to `src/data/article-manifest.ts`; never reorder, reuse or remove an existing entry. The manifest has a 150-article transfer limit. This is a compatibility constraint, not a catalogue target.

## Relationships

Prerequisites describe useful prior knowledge and must form a directed acyclic graph. Related links are suggestions and do not participate in cycle detection. The validator rejects duplicate IDs, unknown references, self-references, duplicate relationships and prerequisite cycles.

## Editorial bar

- Explain the actual system problem, not just the named technology.
- Make assumptions and invariants visible.
- Identify which layer owns each important piece of state.
- Trace at least one critical operation from user input to authoritative outcome.
- Discuss concurrency, failure and recovery when they change the design.
- Explain why the chosen architecture fits and when another design would be better.
- Use diagrams, code and interactive exercises only when they make the reasoning clearer.
- Do not force a fixed section template or pad the article to hit a word count.

## Diagrams

Use `src/components/article/ArchitectureDiagram.astro` for focused system-flow diagrams. Show meaningful boundaries and important relationships; use the caption to explain the point, not repeat node labels. Keep connector labels short and move longer explanations into the legend. Do not add a diagram when prose is clearer.

## Interview exercises

Keep exercises inside the relevant MDX article. Use open-ended prompts and changed constraints. The reader should construct and defend a design, not recognise a memorised answer.

## Search

`searchTerms` should contain genuine aliases and terminology readers might search for. Do not use it as a keyword list.
