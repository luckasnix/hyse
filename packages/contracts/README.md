# Hyse Contracts

Hyse Contracts provides shared values and TypeScript types for Hyse apps. Each product has its own export in the private `@hyse/contracts` package.

## 🚀 Getting started

Follow the [workspace setup instructions](../../README.md#-getting-started) to install dependencies. Add `"@hyse/contracts": "workspace:*"` to the consuming project's dependencies and run `pn install` from the repository root.

Import the product directly. For example, [Hyse API](../../apps/api/README.md) uses the [Comics contract](src/comics.ts) for custom GraphQL scalars.

```ts
import { comicRoleValues, type ComicRole } from "@hyse/contracts/comics";

const roles: readonly ComicRole[] = comicRoleValues;
```

## 🛠️ Development

Keep each product's values and literal types in its own module under `src/`. Register its subpath in [package.json](package.json). Consumers resolve the TypeScript source directly, so the package has no build step. Keep modules free of side effects so bundlers can remove unused exports.

The [Comics module guide](../../apps/api/docs/comics.md#maintaining-the-contract) explains how to update the GraphQL schema and regenerate the resolver types.

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](../../LICENSE.md).
