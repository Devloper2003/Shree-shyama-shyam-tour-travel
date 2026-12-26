import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext Cloudflare configuration.
 *
 * This converts the standard Next.js build output into a Cloudflare Worker
 * bundle (.open-next/worker.js + .open-next/assets).
 *
 * No incremental cache / queue is configured — this site uses only static
 * prerendered pages + edge API routes, so the default (no-op) cache is fine.
 * If ISR/Cache API support is ever needed, add:
 *   import cacheFromR2 from "@opennextjs/cloudflare/overrides/incremental-cache/incr-cache-r2";
 * and an R2 binding in wrangler.jsonc.
 */
export default defineCloudflareConfig({});
