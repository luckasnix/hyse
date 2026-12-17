# Hyse Comics

Hyse Comics is an experimental comic reader. Its Cloudflare Worker renders pages and loads data from the [private Hyse API](../api/README.md). The [Comics workflow](../../.github/workflows/comics.yml) validates the app, its integration with the API and shared tooling.

![Hyse Comics logo](public/logo.svg)

## 🛠️ Stack

- [TypeScript](https://www.typescriptlang.org) keeps the application typed and maintainable.
- [Vite](https://vite.dev) and the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) power development and production builds for [Cloudflare Workers](https://developers.cloudflare.com/workers/).
- [TanStack Start](https://tanstack.com/start) provides the full-stack application framework, including routing and data loading.
- [TanStack Query](https://tanstack.com/start/latest/docs/framework/react/guide/tanstack-query) shares data between loaders, server rendering and browser navigation.
- [GraphQL Code Generator](https://the-guild.dev/graphql/codegen/plugins/presets/preset-client) generates typed documents for calls to the [private Hyse API](../api/README.md).
- [React](https://react.dev) provides the user interface.
- [Material UI](https://mui.com/material-ui), [Embla Carousel](https://www.embla-carousel.com), and [Tabler Icons](https://tabler.io/icons) provide the application's components and icons.
- [Vitest](https://vitest.dev) provides the test runner, using [Browser Mode](https://vitest.dev/guide/browser) with [Playwright](https://playwright.dev) for component and user-interaction tests in Chromium.

## 🚀 Getting started

Install dependencies using the [workspace setup instructions](../../README.md#-getting-started). From the repository root, start Comics, the API and the [Hyse UI](../../packages/ui/README.md) watcher.

```bash
pn dev
```

Open [Comics](http://localhost:3001) or inspect the schema in [GraphiQL](http://localhost:8787/comics/graphql). Use `pn dev:comics` to limit development to Comics and its dependencies. Inside `apps/comics`, `pn dev` starts only the web app and requires a separate `pn dev:api` at the root.

## 🔌 GraphQL

The [server functions](src/services/comics.ts) validate IDs and send fixed [operations](src/graphql/) through the [Worker binding](src/graphql/client.server.ts). Each route loader requests one operation. The home page tolerates unavailable advertisements, and comic details tolerate unavailable credits. The reader requests chapter credits separately when the drawer opens. The [router](src/router.tsx) creates a QueryClient per request and hydrates it in the browser. Public records stay fresh for one minute across locale changes and repeat visits.

Run these commands from `apps/comics` after changing an operation, fragment or [schema](../api/src/modules/comics/schema.graphql). No server is required.

```bash
pn codegen
pn codegen:check
pn type:check
```

Commit the [generated files](src/graphql/generated/) with the source changes. The [client preset](codegen.ts) generates typed strings and unmasked fragment types, with custom scalars from [Hyse Contracts](../../packages/contracts/README.md). Import documents in server handlers and use type-only imports in components. `pn type:check` runs `pn cf-typegen` separately for the local Wrangler environment types.

The web UI always loads data from the API, including in development. The [legacy REST routes](src/routes/api/) keep a [frozen catalog](src/routes/api/-catalog.ts) for [parity checks](../api/docs/comics.md#maintaining-the-contract).

## 🧪 Testing

Run these commands from `apps/comics`. Browser-independent tests run in Node.js. Vitest Browser Mode uses Playwright to run component and user-interaction tests in Chromium. Install Chromium once after installing the project dependencies.

```bash
pn exec playwright install chromium
```

| Command | Purpose |
| --- | --- |
| `pn test` | Run the test suite once. |
| `pn test:watch` | Rerun tests as files change. |
| `pn test:coverage` | Generate a coverage report. |
| `pn test:smoke` | Check server rendering, 404s, navigation and request counts against both running Workers. |

Vitest uses [test/workers.ts](test/workers.ts) to replace `cloudflare:workers` with a mock of `HYSE_API.fetch` for the [server function tests](src/services/comics.test.ts). These tests run without either server.

The [navigation smoke test](test/navigation.mjs) runs separately against the API's in-memory catalog. Keep `pn dev` or `pn preview:comics` running at the repository root and run `pn test:smoke` in a second terminal from `apps/comics`.

Keep reusable test data in [src/mocks](src/mocks/), grouped by domain. Name each mock for the scenario it represents, such as `defaultUserMock`, `brazilianUserMock` or `texturedPageMock`. Use fictional identities, stable IDs and example URLs. Use the generated operation and fragment types for GraphQL data.

## 📦 Production preview

From the repository root, build the web Worker and its assets, then preview it alongside the private API in the local Workers runtime.

```bash
pn --filter hyse-comics-web... run build
pn preview:comics
```

For Worker configuration, publishing instructions, custom domains, and release checks, see the [Comics deployment guide](docs/deployment.md).

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](../../LICENSE.md).
