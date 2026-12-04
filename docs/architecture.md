# Architecture

Astro generates the site as static pages. Svelte provides browser interactions where needed. There is no application backend.

## Build and rendering

Astro loads the MDX collection, validates article metadata and relationships, and generates the homepage, area listings and article pages. The build also emits a static search index. Most page content is delivered as HTML; Svelte components hydrate only for interactive features.

```mermaid
flowchart TD
  MDX[MDX articles] --> COLLECTION[Astro content collection]
  COLLECTION --> BUILD[Static build]
  BUILD --> PAGES[HTML pages]
  BUILD --> INDEX[Search index]
  PAGES --> BROWSER[Browser]
  INDEX --> SEARCH[Client-side search]
  BROWSER --> ISLANDS[Svelte components]
  ISLANDS --> PROGRESS[Progress service]
  PROGRESS --> STORAGE[localStorage]
  PROGRESS --> QR[QR transfer]
```

## Search

`src/pages/search-index.json.ts` generates the index at build time. The browser validates it and ranks results locally. Typing does not issue a request for every query. Titles, summaries, tags and curated search terms carry more weight than incidental body mentions.

The current approach suits a small editorial catalogue. Revisit index size and client-side ranking cost if the corpus grows substantially; a search service is not needed by default.

## Interactive features

Astro owns page structure and content rendering. Svelte is used for search, help, progress controls, reading-position tracking, article navigation and QR transfer. UI primitives come from `@weluvabid/iris`; Tailwind CSS 4 provides utility styling.

## Reading progress

Progress is managed through a shared service rather than direct component writes to browser storage. The service validates snapshots, applies mutations, persists them when storage is available and notifies other parts of the page. Cross-tab changes use browser storage events. If persistence is unavailable, progress may remain in memory for the current page session only.

QR export/import provides explicit transfer between browser profiles. The payload uses the ordered article manifest; see the implementation and tests in `src/lib/progress/` for its format and validation.

## URLs and hosting

Article URLs are derived from stable article IDs. `withBase()` handles the configured deployment base path, allowing local development at `/` and GitHub Pages deployment under `/frontend-system-atlas/`.

The production site is static-hosted on GitHub Pages. The application cannot set arbitrary per-file response headers there; cache policy for hosted assets is controlled by the host/CDN.
