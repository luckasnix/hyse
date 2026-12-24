# Hyse

The Hyse monorepo uses a single pnpm workspace for its [applications](apps/), [private API](apps/api/) and [shared packages](packages/).

## 🗂️ Projects

| Project | Description |
| --- | --- |
| [Hyse API](apps/api/README.md) | Private GraphQL Worker with a read-only Comics module. |
| [Hyse Comics](apps/comics/README.md) | Web reader for comics. |
| [Hyse Novels](apps/novels/README.md) | Web reader for novels. |
| [Hyse UI](packages/ui/README.md) | Private React UI library for workspace apps (`@hyse/ui-web`). |
| [Hyse Contracts](packages/contracts/README.md) | Shared API values and TypeScript types, organized by product (`@hyse/contracts`). |

```mermaid
flowchart LR
    subgraph Apps["Applications"]
        Comics["Hyse Comics"]
        Novels["Hyse Novels"]
    end

    subgraph Packages["Shared packages"]
        UI["Hyse UI"]
        Contracts["Hyse Contracts"]
    end

    Comics -->|queries| API["Hyse API"]
    Novels -->|queries| API
    Apps -.->|import| UI
    Apps -.->|import| Contracts
    API -.->|imports| Contracts
```

See the [infrastructure guide](docs/infrastructure.md) for domain registration, DNS, image hosting and Worker configuration.

## 🚀 Getting started

Install the Node.js version in [`.nvmrc`](.nvmrc) and the pnpm version specified by `packageManager` in [`package.json`](package.json). The workspace uses `pn` as shorthand for pnpm.

```bash
git clone https://github.com/luckasnix/hyse.git
cd hyse
pn install --frozen-lockfile
```

Run `pn dev` from the repository root. Open [Comics](http://localhost:3001) or try a [chapter query](apps/api/docs/comics.md#read-a-chapter) in [GraphiQL](http://localhost:8787/comics/graphql). The API serves an [in-memory catalog](apps/api/src/modules/comics/mocks/catalog.ts). Local development requires no database, credentials or environment files.

The browser talks to Comics. The Comics Worker sends GraphQL requests to the API through the `HYSE_API` service binding. By default, the [workspace launcher](scripts/workers.mjs) gives both Workers a fresh, shared registry on each run.

## ⌨️ Commands

Run these commands from the repository root. Choose one development command per session to avoid starting the same Worker twice.

| Command | Purpose |
| --- | --- |
| `pn dev` or `pn dev:all` | Start all development servers and watch shared packages. Currently this starts Comics, the API and the Hyse UI watcher. |
| `pn dev:api` | Start the API at [localhost:8787/comics/graphql](http://localhost:8787/comics/graphql). |
| `pn dev:comics` | Start only the services and packages needed for Comics. |
| `pn build` | Build the workspace packages. |
| `pn preview:comics` | Preview the built Comics app with the local API. |
| `pn type:check` | Check TypeScript types. |
| `pn check-ci` | Check formatting, lint, and import order across the workspace. |

See the [Comics README](apps/comics/README.md) for GraphQL generation and the [workspace deployment guide](docs/deployment.md) for release order.

## 🧪 Testing

Install Chromium once with `pn -C apps/comics exec playwright install chromium`. Run the following commands from the repository root.

| Command | Purpose |
| --- | --- |
| `pn test` | Run the API, Comics and Hyse UI test suites. |
| `pn test:coverage` | Run the suites with coverage. |
| `pn -C apps/comics test:smoke` | Check server rendering and browser navigation in a second terminal while `pn dev` or `pn preview:comics` is running. |

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](LICENSE.md).
