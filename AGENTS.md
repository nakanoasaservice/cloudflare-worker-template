# Cloudflare Workers

STOP. Your knowledge of Cloudflare Workers APIs and limits may be outdated. Always retrieve current documentation before any Workers, KV, R2, D1, Durable Objects, Queues, Vectorize, AI, or Agents SDK task.

## Docs

- https://developers.cloudflare.com/workers/
- Search: `pnpm exec cf docs search "<question>"`
- Hono: https://hono.dev/docs

For all limits and quotas, retrieve from the product's `/platform/limits/` page. eg. `/workers/platform/limits`

## Commands

| Command               | Purpose                   |
| --------------------- | ------------------------- |
| `pnpm run dev`        | Local development         |
| `pnpm run deploy`     | Deploy to Cloudflare      |
| `pnpm run preview`    | Deploy a Worker Preview   |
| `pnpm run cf-typegen` | Generate TypeScript types |
| `pnpm run check`      | Lint + format + typecheck |
| `pnpm run check:fix`  | Lint + format (autofix)   |
| `pnpm run test`       | Run tests                 |

This project uses the Cloudflare CLI (`cf`, https://developers.cloudflare.com/cf/), not Wrangler. Configuration lives in `cloudflare.config.ts`.
Find commands with `pnpm exec cf cli search "<task>"` and docs with `pnpm exec cf docs search "<question>"`.

Run `cf-typegen` after changing bindings in cloudflare.config.ts.

## Node.js Compatibility

https://developers.cloudflare.com/workers/runtime-apis/nodejs/

## Errors

- **Error 1102** (CPU/Memory exceeded): Retrieve limits from `/workers/platform/limits/`
- **All errors**: https://developers.cloudflare.com/workers/observability/errors/

## Product Docs

Retrieve API references and limits from:
`/kv/` · `/r2/` · `/d1/` · `/durable-objects/` · `/queues/` · `/vectorize/` · `/workers-ai/` · `/agents/`

<!-- hono-cli:start -->

## Hono CLI

- Verify changes with Hono CLI instead of a browser or curl: `pnpm exec hono request <path>`, `pnpm exec hono batch -` for flows. Run `pnpm exec hono --help` first.
- `c.env` has the local bindings (KV, D1, R2, vars). Keep the default `vite` runtime: `--runtime workerd` does not support `cloudflare.config.ts` yet.

<!-- hono-cli:end -->
