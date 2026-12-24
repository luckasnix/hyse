# Deployment

Applications in this workspace target Cloudflare Workers. Each application owns its Worker configuration and deployment scripts. Select the application you intend to publish before running its commands.

Before changing a public hostname, check the [infrastructure guide](infrastructure.md) for the DNS provider, the image CDN and the private API binding.

## Prepare the workspace

From the repository root, install dependencies using the Node.js version in [`.nvmrc`](../.nvmrc) and the pnpm version in [`package.json`](../package.json).

```bash
pn install --frozen-lockfile
```

## Validate an application locally

Open the application's directory under `apps/` and run its type check and deployment dry run.

```bash
pn type:check
pn deploy:check
```

The dry run builds the Worker and validates its deployment bundle locally. To preview Comics with its private API, run both previews from the repository root after building Comics.

```bash
pn preview:comics
```

## Publish an application

Publish `hyse-api` first and verify that `hyse-comics-web` targets the same account through `HYSE_API`. Keep the API private. Deploy compatible schema additions before their consumers and retire fields only after every consumer has migrated. Roll back the web app first if both releases need to be reverted.

For the first deployment from your machine, authenticate with Wrangler and verify the Cloudflare account.

```bash
pn exec wrangler login
pn exec wrangler whoami
```

Review the Worker name and bindings in the application's Wrangler configuration. From that application's directory, run the deployment script.

```bash
pn run deploy
```

For a public Worker, open the published URL. For a private Worker, verify it through its consumer. Follow the release checks in the application's guide.

## Application guides

- [Hyse API](../apps/api/docs/deployment.md)
- [Hyse Comics](../apps/comics/docs/deployment.md)
