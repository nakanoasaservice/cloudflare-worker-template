/**
 * Project configuration for the Cloudflare CLI (`cf`).
 * https://developers.cloudflare.com/cf/projects/cloudflare-config/
 */
import { defineConfig } from "cf/config";

// Importing the module (instead of naming its path) lets `cf` type
// `exports` and `ctx.exports` from what src/index.ts really exports.
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "naas-cloudflare-worker-template",
		compatibilityDate: "2026-02-28",
		compatibilityFlags: [
			// "nodejs_compat"
		],
		entrypoint,
		observability: {
			enabled: true,
		},

		/**
		 * Bindings, inline values and secrets go under `env`, built with the
		 * `bindings` helpers from "cf/config". Run `pnpm cf-typegen` afterwards.
		 * https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings
		 */
		// env: {},
	},
});

/**
 * Worker Previews (`pnpm preview`, and every pull request through
 * .github/workflows/preview.yml) are built from this same file. To give
 * Previews their own resources, export a function instead and branch on
 * `isPreview`:
 *
 *   export default defineConfig(({ isPreview }) => ({ worker: { ... } }));
 *
 * https://developers.cloudflare.com/workers/previews/resources/
 */
