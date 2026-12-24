# Infrastructure

Squarespace is the registrar for `hyse.app`. Cloudflare manages its DNS, serves public images from R2 and provides the Workers runtime for Hyse Comics and Hyse API.

## Domain registration and DNS

| Task | Where to manage it |
| --- | --- |
| Renew `hyse.app`, update registrant details or manage the transfer lock | Squarespace Domains |
| Change the authoritative nameservers or publish a DNSSEC delegation signer (DS) record | Squarespace Domains |
| Add or update DNS records for `hyse.app` and its subdomains | Cloudflare DNS |
| Manage the custom domain for `cdn.hyse.app` | Cloudflare R2 settings for `hyse-images` |

Squarespace delegates `hyse.app` to `cartman.ns.cloudflare.com` and `rafe.ns.cloudflare.com`.

Cloudflare signs the DNS zone with DNSSEC. Squarespace publishes the corresponding DS record in the parent `.app` zone. If the signing key changes, check the DS details in Cloudflare against the record at Squarespace. A mismatch can prevent DNS resolution for the entire domain.

## Public images

The browser fetches images directly from `https://cdn.hyse.app`. The path matches the object key in the `hyse-images` bucket. For example, `comics/metaverse-cavalry/cv.webp` maps to the [Metaverse Cavalry cover](https://cdn.hyse.app/comics/metaverse-cavalry/cv.webp). The bucket's `r2.dev` endpoint is disabled.

The [upload script](../scripts/upload-image.mjs) accepts WebP, AVIF and JPEG XL files up to 2 MiB under `comics/`, `users/` or `advertisements/`. These checks apply only to uploads through the script. Use `--check` to validate a local file without uploading it.

```bash
node scripts/upload-image.mjs cover.webp comics/example/cover.webp --check
```

## Applications

[Hyse Comics](../apps/comics/wrangler.jsonc) runs as the public-facing `hyse-comics-web` Worker. It sends GraphQL requests to [Hyse API](../apps/api/wrangler.jsonc) through the `HYSE_API` service binding. Both Workers must use the same Cloudflare account. Keep `hyse-api` private, with no public route or custom domain.

See the [deployment guide](deployment.md) for local validation, release order and application-specific checks.
