# Frontend System Atlas

A field guide to designing frontend systems. The aim is to get from an unfamiliar product brief to a coherent architecture, explain the decisions behind it, and adapt that design when the constraints change.

This is an interview-preparation resource first. It is built around system studies and the reasoning that connects them, not a large bank of questions with memorised answers.

## What is here?

- Architecture foundations: requirements, boundaries, state, data, rendering, reliability and security.
- Product systems: search, feeds, messaging, notifications, dashboards, data grids, commerce, checkout, booking and file management.
- Realtime and offline systems: offline-first applications, synchronisation, collaboration and cross-tab coordination.
- Editors and frontend platforms: spreadsheets, workflow builders, whiteboards, plugins, microfrontends and shared platforms.
- Interview practice: a repeatable design method and drills that change the constraints halfway through.

The site reuses the static-first Astro and Svelte foundation from Frontend Atlas. Articles are MDX, validated as a content graph, indexed at build time and searched in the browser. Reading progress remains local; there are no accounts or application backend.

## Editorial bar

An article should help you make decisions, not memorise a diagram. It should explain the constraints that matter, identify authoritative state, trace important operations, expose failure modes and defend trade-offs. Use examples and code when they clarify a decision. Do not pad an article to make it look comprehensive, and do not force every system into the same outline.

## Development

Requirements: Node.js 26.13.0 and pnpm 12.0.0.

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm dev
```

Useful checks:

```sh
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

## Adding an article

Add an MDX file under `src/content/articles/<area>/`. Give it a stable kebab-case ID, a useful summary, curated search terms and valid prerequisite/related IDs. Add the ID to `src/data/article-manifest.ts` so progress transfer can identify it across builds. The manifest is not an editorial quota.

Read [content architecture](docs/content-architecture.md) and [architecture](docs/architecture.md) before changing the content model.

## License

- Application source: MIT.
- Original educational articles: CC BY 4.0.
