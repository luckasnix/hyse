# Hyse UI

Hyse UI is the workspace library for shared React components and hooks. Hyse web apps import it locally as `@hyse/ui-web`.

## 🚀 Getting started

Follow the [workspace setup instructions](../../README.md#-getting-started) to install dependencies and build the library. [Hyse Comics](../../apps/comics/README.md) already declares `"@hyse/ui-web": "workspace:*"` in its dependencies. To link another workspace app, add the same dependency to its `package.json` and run `pn install` from the repository root.

## 📖 Documentation

Browse the [API reference](docs/api.md) for available exports and usage examples.

## 🛠️ Development

The public API lives in `src/index.ts`. When adding a hook or component, export it and its public types from that entry point. Add its reference page under `docs/hooks/` or `docs/components/` and link it from the API reference. React is a peer dependency supplied by the consuming app.

From the repository root, `pn dev:comics` starts Comics, the API and the Hyse UI watcher. To work on the library by itself, use the following commands.

| Command | Purpose |
| --- | --- |
| `pn --filter @hyse/ui-web run dev` | Rebuild the library as its source changes. |
| `pn --filter @hyse/ui-web run build` | Generate the ESM entry point and TypeScript declarations in `packages/ui/dist/`. |
| `pn --filter @hyse/ui-web run type:check` | Check the package's TypeScript source and build configuration. |

The `prepare` script runs the initial build during workspace installation. The generated `dist/` directory is ignored by Git.

## 🧪 Testing

The hook tests run in Chromium with Vitest and Playwright. From `packages/ui`, install Chromium once with `pn exec playwright install chromium` and run the following commands.

| Command            | Purpose                     |
| ------------------ | --------------------------- |
| `pn test`          | Run the test suite once.    |
| `pn test:coverage` | Generate a coverage report. |

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](../../LICENSE.md).
