# Hyse Comics

Hyse Comics is an experimental comic reader. It runs in the local Cloudflare Workers runtime while its first deployment is pending. The [Comics workflow](../../.github/workflows/comics.yml) validates changes to the app and shared tooling.

![Hyse Comics logo](public/logo.svg)

## 🛠️ Stack

- [TypeScript](https://www.typescriptlang.org) keeps the application typed and maintainable.
- [Vite](https://vite.dev) and the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) power development and production builds for [Cloudflare Workers](https://developers.cloudflare.com/workers/).
- [TanStack Start](https://tanstack.com/start) provides the full-stack application framework, including routing and data loading.
- [React](https://react.dev) provides the user interface.
- [Material UI](https://mui.com/material-ui), [Embla Carousel](https://www.embla-carousel.com), and [Tabler Icons](https://tabler.io/icons) provide the application's components and icons.
- [Vitest](https://vitest.dev) provides the test runner, using [Browser Mode](https://vitest.dev/guide/browser) with [Playwright](https://playwright.dev) for component and user-interaction tests in Chromium.

## 🚀 Getting started

Follow the [workspace setup instructions](../../README.md#-getting-started) to install dependencies. From the repository root, start the app and watch [Hyse UI](../../packages/ui/README.md) for changes.

```bash
pn dev:comics
```

Open [http://localhost:3001](http://localhost:3001). To run only the Comics dev server, use `pn dev` from `apps/comics`. Run the testing and preview commands below from that directory.

## 🧪 Testing

Browser-independent tests run in Node.js. Vitest Browser Mode uses Playwright to run component and user-interaction tests in Chromium. Install Chromium once after installing the project dependencies.

```bash
pn exec playwright install chromium
```

| Command            | Purpose                      |
| ------------------ | ---------------------------- |
| `pn test`          | Run the test suite once.     |
| `pn test:watch`    | Rerun tests as files change. |
| `pn test:coverage` | Generate a coverage report.  |

## 📦 Production preview

Build the Worker and its static assets, then preview the production build in the local Workers runtime.

```bash
pn build
pn preview
```

For Worker configuration, publishing instructions, custom domains, and release checks, see the [Comics deployment guide](docs/deployment.md).

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](../../LICENSE.md).
