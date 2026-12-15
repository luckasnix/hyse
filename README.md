# Hyse Web

This monorepo contains Hyse's web applications and shared packages. Each app lives under [`apps/`](apps/) and has its own README and deployment configuration. A pnpm workspace manages dependencies and shared development tools.

## 🗂️ Projects

| Project | Description |
| --- | --- |
| [Hyse Comics](apps/comics/README.md) | Experimental comic reader. |
| [Hyse Novels](apps/novels/README.md) | Novel reader. Only public assets are available so far. |
| [Hyse UI](packages/ui/README.md) | Private React UI library for workspace apps (`@hyse/ui-web`). |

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
| `pn build` | Build the workspace packages. |
| `pn type:check` | Check TypeScript types. |
| `pn test` | Run the test suites. |
| `pn test:coverage` | Run the tests with coverage. |
| `pn check-ci` | Check formatting, lint, and import order across the workspace. |

For deployment instructions, see the [workspace deployment guide](docs/deployment.md).

## 📄 License

The software in this monorepo is licensed under the [PolyForm Shield License 1.0.0](LICENSE.md).
