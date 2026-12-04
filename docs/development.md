# Development

## Toolchain

The repository pins Node.js `26.13.0` in `.node-version` and pnpm `12.0.0` in `package.json`. Use the pinned versions and the committed lockfile.

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm dev
```

## Commands

| Command             | Purpose                                                      |
| ------------------- | ------------------------------------------------------------ |
| `pnpm dev`          | Start the Astro development server.                          |
| `pnpm build`        | Build the static site into `dist/`.                          |
| `pnpm preview`      | Preview the production build.                                |
| `pnpm typecheck`    | Run Astro diagnostics.                                       |
| `pnpm lint`         | Run ESLint with warnings treated as errors.                  |
| `pnpm lint:fix`     | Apply available ESLint fixes.                                |
| `pnpm test`         | Run the Node.js test suite.                                  |
| `pnpm format`       | Format supported files.                                      |
| `pnpm format:check` | Check formatting.                                            |
| `pnpm check`        | Run lint, formatting, typecheck, tests and production build. |

Run `pnpm check` before submitting changes. CI uses the same quality gate.

## Changing content

Follow [the content guide](content-guide.md) when adding or changing articles. Update the manifest and relationships when required, then run `pnpm check`.

## Changing progress

Progress logic lives under `src/lib/progress/`:

- `model.ts` validates and normalises snapshots.
- `storage.ts` handles browser persistence and legacy migration.
- `service.ts` owns mutations and persistence coordination.
- `events.ts` handles same-tab and cross-tab notifications.
- `qr.ts` encodes and decodes transfer payloads.

Update the relevant tests when changing snapshot shape, merge behaviour or QR transfer. Storage migrations and QR format changes are separate compatibility concerns. The article manifest order is part of the QR format; do not reorder existing IDs.

## CI and deployment

`.github/workflows/ci.yml` runs `pnpm check` for pushes and pull requests targeting `main`. `.github/workflows/deploy.yml` runs the quality gate, builds for the GitHub Pages base path and deploys `dist/`.
