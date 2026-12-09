# Cloudflare Worker Template

A minimal Cloudflare Workers template using [Hono](https://hono.dev/) and TypeScript.

## Stack

- **Runtime**: Cloudflare Workers
- **Framework**: Hono
- **Language**: TypeScript
- **Toolchain**: [Vite+](https://viteplus.dev/) (Oxlint, Oxfmt and type checking via `vp check`; Vitest via `vp test`)
- **Test**: Vitest + `@cloudflare/vitest-plugin`

## Getting Started

Requires Node.js and [pnpm](https://pnpm.io/). With [mise](https://mise.jdx.dev/), `mise install` sets up the versions pinned in [mise.toml](mise.toml). Otherwise, run `corepack enable` to use the pnpm version pinned in `packageManager` in [package.json](package.json).

```bash
pnpm install
pnpm run dev
```

## Commands

| Command               | Description                       |
| --------------------- | --------------------------------- |
| `pnpm run dev`        | Start local dev server            |
| `pnpm run deploy`     | Deploy to Cloudflare Workers      |
| `pnpm run preview`    | Deploy a Worker Preview           |
| `pnpm run test`       | Run tests                         |
| `pnpm run check`      | Lint, format and type check       |
| `pnpm run check:fix`  | Auto-fix lint and format issues   |
| `pnpm run cf-typegen` | Generate Cloudflare binding types |

## Project Structure

```
src/
  index.ts   # Entry point
cloudflare.config.ts # Cloudflare CLI (cf) configuration
```

## Configuration

The project is developed, built and deployed with the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/).
Edit [cloudflare.config.ts](cloudflare.config.ts) to configure:

- Inline values, secrets and bindings (KV, R2, D1, AI, etc.) under `worker.env`
- Static assets
- Routes, custom domains and other triggers

Types for `Env` are generated into `.cloudflare/types` (not committed) by
`pnpm run dev`, `pnpm run build` and `pnpm run cf-typegen`.

### Previews

[Worker Previews](https://developers.cloudflare.com/workers/previews/) are
isolated copies of the Worker with their own URL. `pnpm run preview` deploys one
named after the current branch.

[.github/workflows/preview.yml](.github/workflows/preview.yml) deploys a
Preview named `pr-<number>` for every pull request, comments its URL, and
deletes it when the pull request closes. To turn it on, add the repository
secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; without them the
workflow does nothing. If you rename the Worker, update the name in the
workflow's cleanup job too. Preview URLs are public unless you protect them
with Cloudflare Access.

### Runtime versions

`package.json` is the source of truth for development Node.js (`devEngines.runtime`)
and pnpm (`packageManager`). The major versions in `mise.toml` only bootstrap the
environment. Install the [global Vite+ CLI](https://viteplus.dev/guide/global-cli)
with environment management enabled, then use `vp install --frozen-lockfile`
and `vp run <script>` to run with the declared versions. `pnpm` commands also use
them when the Vite+ shims are active. The project-local CLI alone does not switch
Node.js versions.

CI reads the same manifest automatically; compatibility-test matrices explicitly
override Node.js. pnpm runtime management is disabled so it does not override
Vite+'s selection. Keep any consumer-facing `engines.node` support range separate
from the development pin.
