# Hyse API

Hyse API is a private GraphQL service for Hyse apps. It runs in the local Cloudflare Workers runtime while its first deployment is pending. The [API workflow](../../.github/workflows/api.yml) validates changes to the API, the Comics data and shared tooling.

## 🛠️ Stack

- [TypeScript](https://www.typescriptlang.org) checks the API, repositories and [shared contracts](../../packages/contracts/README.md).
- [GraphQL Yoga](https://the-guild.dev/graphql/yoga-server/docs/integrations/integration-with-cloudflare-workers) serves the [Comics schema](src/modules/comics/schema.graphql) on [Cloudflare Workers](https://developers.cloudflare.com/workers/).
- [GraphQL Code Generator](https://the-guild.dev/graphql/codegen/docs/advanced/programmatic-usage) generates TypeScript types for resolvers from the local schema.
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/) runs the local development server and bundles the Worker.
- [Vitest](https://vitest.dev) runs the tests in the [Workers runtime](https://developers.cloudflare.com/workers/testing/vitest-integration/) with Istanbul coverage.

## 🚀 Getting started

Follow the [workspace setup instructions](../../README.md#-getting-started) to install dependencies. From the repository root, start the API.

```bash
pn dev:api
```

Open [GraphiQL](http://localhost:8787/comics/graphql) and try the [chapter query](docs/comics.md#read-a-chapter). To run the web app, API and Hyse UI together, use `pn dev:comics` instead. The web Worker calls the private API through `HYSE_API`. The REST routes remain available for parity tests.

To start the API from `apps/api`, run `pn dev`. Run the testing and preview commands below from that directory.

## 🧪 Testing

The [test setup](test/rest-reference.mjs) calls the 14 Comics REST operations in Node.js for all mock IDs. Vitest sends equivalent GraphQL queries to the Worker and compares complete responses, including order and nullable fields. Neither server needs to be running.

| Command            | Purpose                             |
| ------------------ | ----------------------------------- |
| `pn test`          | Run the test suite once.            |
| `pn test:watch`    | Rerun tests as files change.        |
| `pn test:coverage` | Generate a coverage report.         |
| `pn codegen:check` | Check the generated resolver types. |

See the [Comics module guide](docs/comics.md#maintaining-the-contract) for instructions on regenerating the types and maintaining the [in-memory catalog](src/modules/comics/mocks/catalog.ts).

## 📦 Production preview

Build the Worker with a deployment dry run, then start a local preview using the same Wrangler configuration.

```bash
pn build
pn preview
```

For Worker configuration, publishing instructions, service bindings and release checks, see the [API deployment guide](docs/deployment.md).

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](../../LICENSE.md).
