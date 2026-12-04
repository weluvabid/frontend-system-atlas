# Content architecture

The content is the product. The site should make design studies easy to find and read without turning every new article into a migration project.

## Where articles live

```text
src/content/articles/<area>/<article>.mdx
```

The areas are `foundations`, `product-systems`, `realtime-offline`, `editors-platforms` and `interview-practice`. Astro's Content Collections load the files through the glob loader; `src/content.config.ts` owns the schema.

## Frontmatter

Each article has a stable kebab-case `id`, title, area (`domain`), summary, difficulty, estimated reading time, tags, optional search terms, prerequisites, related articles and featured flag. The schema is the source of truth.

IDs are used by routes, search, relationships and local reading progress. Treat an ID change as a migration, not a filename cleanup. The ordered article manifest supports progress transfer; it is not a maximum article count or a reason to preserve retired content indefinitely.

## Relationships

Prerequisites describe useful prior knowledge and must form a directed acyclic graph. Related links are suggestions and do not participate in cycle detection. The content validator rejects duplicate IDs, unknown references, self-references, duplicate relationships and prerequisite cycles.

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

Use `src/components/article/ArchitectureDiagram.astro` for small system-flow diagrams embedded in MDX. Keep diagrams focused on ownership boundaries and the direction of important commands or data. The caption should explain the point the reader should notice; it should not repeat every node label. Do not add a diagram when a short paragraph or sequence is clearer, and do not turn the component into a general-purpose drawing language.

## Interview exercises

Exercises belong inside the relevant MDX article. Use open-ended prompts and changed constraints rather than a separate multiple-choice question bank. A reader should have to construct and defend a design, not recognise a memorised answer.

## Search

The build emits a compact search index. `searchTerms` should contain genuine aliases and terminology someone might search for; do not use it as an SEO keyword bucket.
