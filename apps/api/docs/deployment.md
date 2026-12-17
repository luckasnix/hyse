# Hyse API deployment

The [Wrangler configuration](../wrangler.jsonc) defines the private `hyse-api` Worker. It has no public routes or domains. Both `workers_dev` and `preview_urls` are disabled. The [API workflow](../../../.github/workflows/api.yml) only checks changes. The first deployment is pending.

## Validate locally

Install dependencies as described in the [workspace guide](../../../docs/deployment.md). Run these commands from `apps/api`.

```bash
pn codegen:check
pn type:check
pn test:coverage
pn deploy:check
pn preview
```

The dry run writes the bundle to `dist/` without uploading it. Preview starts a local Worker from the same Wrangler configuration. The `Text` rule loads the schema from the `.graphql` file. No production credentials or remote resources are required.

Open [GraphiQL](http://localhost:8787/comics/graphql) or send a request from a second Bash terminal.

```bash
curl -sS http://localhost:8787/comics/graphql \
  -H 'Content-Type: application/json' \
  --data '{"query":"query Smoke($id: ID!) { chapter(id: $id) { comic { title } pages { id } } }","variables":{"id":"3URztCal8w"}}'
```

Confirm the result has no errors, the title is _Metaverse Cavalry_ and the chapter has four pages. Check that `/novels/graphql` returns HTTP 404.

## Future manual publication

Use [Cloudflare Service Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/) to keep this Worker private. When ready to publish, authenticate from `apps/api`, verify the intended account and Worker name, then deploy the API **before** any consumer references it.

```bash
pn exec wrangler login
pn exec wrangler whoami
pn run deploy
```

The [Comics configuration](../../comics/wrangler.jsonc) declares the binding below. Both projects set the same [local Worker registry](https://developers.cloudflare.com/cf/environment-variables/) in their development and preview scripts. Run `pn dev:comics` from the workspace root to start both Workers, or leave the API preview running while starting the built Comics preview.

```json
{
  "services": [{ "binding": "HYSE_API", "service": "hyse-api" }]
}
```

After binding changes, regenerate the consumer's environment types with `pn -C apps/comics cf-typegen` from the repository root. The [server functions](../../comics/src/services/comics.ts) validate IDs and send known operations through `env.HYSE_API.fetch`. The binding selects the target Worker without public DNS. Run `pn -C apps/comics test:smoke` with both Workers running.

## Release checks and rollback

- Verify the homepage, reader, comic details and user profile via direct URLs and client navigation. Verify that the reader's credits load when the panel opens.
- Preserve old fields while rolling out new consumers. If both Workers need a rollback, restore the compatible frontend first, then run `pn exec wrangler rollback <VERSION_ID>` from `apps/api` with a verified previous API version. Repeat the smoke checks.
- The current prototype uses only in-memory records and external image URLs. It has no database, storage bindings or application secrets. Replace mock preference access with authenticated access before using real user data. Keep local secrets in `.dev.vars` and manage production values with [Wrangler secrets](https://developers.cloudflare.com/workers/configuration/secrets/).
