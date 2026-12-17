# Hyse Comics deployment

Hyse Comics builds as the `hyse-comics-web` Cloudflare Worker. It serves the rendered pages, `/api` routes, and static assets. Follow the [workspace deployment guide](../../../docs/deployment.md) for installation and publishing. Run app commands from `apps/comics`.

## Worker configuration

The [Wrangler configuration](../wrangler.jsonc) binds `HYSE_API` to `hyse-api` using a [Service Binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/http/). Publish the [private API](../../api/docs/deployment.md) first in the same account. If you have several Cloudflare accounts, set `account_id` to the intended account before deploying.

During SSR, loaders call [server functions](https://tanstack.com/start/latest/docs/framework/react/guide/server-functions) directly. Browser navigation calls those functions on the Comics origin. Only the web Worker sends GraphQL requests through the binding. No public API URL, CORS configuration or secret is required.

Vite generates `dist/server`, `dist/client`, and `.wrangler/deploy/config.json` inside `apps/comics`. Wrangler uses that configuration to package the server and assets together.

## Local verification

Run `pn codegen:check`, `pn type:check`, `pn test:coverage` and `pn deploy:check` before publication. GraphQL generation uses the local schema. Wrangler generates the separate binding types during the type check.

Follow the [preview instructions](../README.md#-production-preview), then run `pn test:smoke` in a second terminal. Both development and preview scripts use Node's `--env-file` to load [workers.env](../../../workers.env). This sets `CLOUDFLARE_DEV_REGISTRY_PATH` to the workspace's `.wrangler/registry` so [Vite and Wrangler can discover each other](https://developers.cloudflare.com/workers/local-development/multi-workers/). Keep secrets out of this tracked file. If requests fail, confirm that both Workers are running through the package scripts on ports 3001 and 8787.

If a Worker was forcibly stopped, Miniflare can reserve its name for up to 90 seconds. Leave both processes running and retry after that interval. The smoke test waits for the binding before checking the rendered pages.

## Release checks

The [Comics workflow](../../../.github/workflows/comics.yml) reports the `Standard` check on pull requests. It checks operations against the schema, generated files, types, formatting, lint, tests, the build and local previews when either Worker or shared tooling changes.

Run these checks in the production preview and again at the published URL.

- Open the homepage and confirm the recommendations load.
- Open a comic, a chapter, and a user profile directly by URL to check server-side rendering.
- Check that covers and chapter images load from their external URLs. Open the reader drawer, check chapter credits and change chapters. Confirm that the browser makes no data requests to `/api/*` or `/comics/graphql`.
- Keep `/api/comics` available for REST parity until the old backend is retired. Roll back Comics before the API if both releases need reverting.

After the first deployment, the Worker can use a [Cloudflare Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) such as `comics.hyse.app` if the account manages the `hyse.app` zone.

## Data, bindings, and secrets

The prototype serves mock data and requires no D1, KV, R2, or production secrets. Sign-in and sign-up are UI placeholders.

After changing bindings in [`wrangler.jsonc`](../wrangler.jsonc), regenerate their TypeScript definitions with `pn cf-typegen`.

Use `apps/comics/.dev.vars` for local secrets. For production secrets, use `pn exec wrangler secret put SECRET_NAME` or the Cloudflare dashboard. Variables prefixed with `VITE_` are exposed to the browser. See [Cloudflare secrets](https://developers.cloudflare.com/workers/configuration/secrets/).
