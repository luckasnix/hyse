# Hyse API

Hyse API is a private GraphQL service for Hyse apps. It serves the [Comics catalog](src/modules/comics/mocks/catalog.ts) from memory on Cloudflare Workers. The [API workflow](../../.github/workflows/api.yml) validates the API, the Comics data and shared tooling.

## 🛠️ Stack

- [TypeScript](https://www.typescriptlang.org) checks the API, repositories and [shared contracts](../../packages/contracts/README.md).
- [GraphQL Yoga](https://the-guild.dev/graphql/yoga-server/docs/integrations/integration-with-cloudflare-workers) serves the [Comics schema](src/modules/comics/schema.graphql) on [Cloudflare Workers](https://developers.cloudflare.com/workers/).
- [GraphQL Code Generator](https://the-guild.dev/graphql/codegen/docs/advanced/programmatic-usage) generates TypeScript types for resolvers from the local schema.
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/) runs the local development server and bundles the Worker.
- [Vitest](https://vitest.dev) runs the tests in the [Workers runtime](https://developers.cloudflare.com/workers/testing/vitest-integration/) with Istanbul coverage.

## 🚀 Getting started

Install dependencies using the [workspace setup instructions](../../README.md#-getting-started). To start the API alone, run this command from the repository root.

```bash
pn dev:api
```

Open [GraphiQL](http://localhost:8787/comics/graphql) and try the [chapter query](docs/comics.md#read-a-chapter). To include [Comics](../comics/README.md) and the Hyse UI watcher, use `pn dev` from the repository root. Inside `apps/api`, `pn dev` starts only the API.

## 🔌 GraphQL

The Comics Worker calls `/comics/graphql` through the `HYSE_API` service binding. See the [Comics module guide](docs/comics.md#maintaining-the-contract) for the schema, resolvers and mock data. After editing the schema, run these commands from `apps/api` and commit the generated types with the schema.

```bash
pn codegen
pn codegen:check
pn type:check
```

## 🧪 Testing

Run these commands from `apps/api`. The [test setup](test/rest-reference.mjs) calls the 14 [legacy REST operations](../comics/src/routes/api/) in Node.js for all mock IDs. Vitest sends equivalent GraphQL queries to the Worker and compares complete responses, including order and nullable fields. Neither server needs to be running.

| Command            | Purpose                      |
| ------------------ | ---------------------------- |
| `pn test`          | Run the test suite once.     |
| `pn test:watch`    | Rerun tests as files change. |
| `pn test:coverage` | Generate a coverage report.  |

## 📦 Production preview

From `apps/api`, build the Worker with a deployment dry run, then start a local preview using the same Wrangler configuration.

```bash
pn build
pn preview
```

For Worker configuration, publishing instructions, service bindings and release checks, see the [API deployment guide](docs/deployment.md).

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](../../LICENSE.md).
