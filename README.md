# Hyse Web

This monorepo contains Hyse's web applications and shared packages. Each app lives under [`apps/`](apps/) and has its own README and deployment configuration. A pnpm workspace manages dependencies and shared development tools.

## 🗂️ Projects

| Project | Description |
| --- | --- |
| [Hyse API](apps/api/README.md) | Private GraphQL Worker with a read-only Comics module. |
| [Hyse Comics](apps/comics/README.md) | Experimental comic reader. |
| [Hyse Novels](apps/novels/README.md) | Novel reader. Only public assets are available so far. |
| [Hyse UI](packages/ui/README.md) | Private React UI library for workspace apps (`@hyse/ui-web`). |
| [Hyse Contracts](packages/contracts/README.md) | Shared API values and TypeScript types, organized by product (`@hyse/contracts`). |

## 🚀 Getting started

Install the Node.js version in [`.nvmrc`](.nvmrc) and the pnpm version specified by `packageManager` in [`package.json`](package.json). The workspace uses `pn` as shorthand for pnpm.

```bash
git clone https://github.com/luckasnix/hyse-web.git
cd hyse-web
pn install --frozen-lockfile
```

## ⌨️ Commands

Run these commands from the repository root. Build, type-check, and test commands run in each workspace package that defines the corresponding script. To run a single app, follow its README.

| Command | Purpose |
| --- | --- |
| `pn dev` or `pn dev:all` | Start all app development servers and watch their shared packages. |
| `pn dev:api` | Start the API at [localhost:8787/comics/graphql](http://localhost:8787/comics/graphql). |
| `pn dev:comics` | Start [Comics](http://localhost:3001), the API and the Hyse UI watcher together. |
| `pn build` | Build the workspace packages. |
| `pn type:check` | Check TypeScript types. |
| `pn test` | Run the test suites. |
| `pn test:coverage` | Run the tests with coverage. |
| `pn check-ci` | Check formatting, lint, and import order across the workspace. |

Comics reads data from the private API through a Cloudflare Service Binding. Choose one development command per session to avoid running the same Worker twice. See the [Comics README](apps/comics/README.md) for GraphQL generation and testing, and the [workspace deployment guide](docs/deployment.md) for release order.

## 📄 License

The software in this monorepo is licensed under the [PolyForm Shield License 1.0.0](LICENSE.md).
