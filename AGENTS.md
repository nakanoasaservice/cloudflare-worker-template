# Cloudflare Workers

Your knowledge of Cloudflare APIs and limits may be outdated. Check current docs before any Cloudflare task: `pnpm exec cf docs search "<question>"`.

This project uses the Cloudflare CLI (`cf`), not Wrangler. Configuration lives in `cloudflare.config.ts`. Find commands with `pnpm exec cf cli search "<task>"`.

Run `pnpm run cf-typegen` after changing bindings, and `pnpm run check` and `pnpm run test` before finishing.

<!-- hono-cli:start -->

## Hono CLI

- Verify changes with Hono CLI instead of a browser or curl: `pnpm exec hono request <path>`, `pnpm exec hono batch -` for flows. Run `pnpm exec hono --help` first.
- `c.env` has the local bindings (KV, D1, R2, vars). Keep the default `vite` runtime: `--runtime workerd` does not support `cloudflare.config.ts` yet.

<!-- hono-cli:end -->
