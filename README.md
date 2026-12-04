# Frontend System Atlas

A practical guide to designing frontend systems. It focuses on the decisions behind an architecture: requirements, state ownership, data flow, failure handling, performance and trade-offs.

The catalogue is organised around architectural foundations, product systems, realtime and offline applications, editors and frontend platforms, and interview practice.

## Development

Requirements: Node.js `26.13.0` and pnpm `12.0.0`.

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm dev
```

Run the full quality gate before submitting changes:

```sh
pnpm check
```

See [development](docs/development.md) for the available commands and [content guide](docs/content-guide.md) for article conventions.

## License

- Application source: MIT.
- Original educational articles: CC BY 4.0.
