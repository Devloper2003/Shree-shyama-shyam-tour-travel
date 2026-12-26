// Standard import — with driverAdapters preview feature this uses the WASM
// query compiler. The `async_hooks` module it references is provided natively
// by Cloudflare's nodejs_compat v2 (compatibility_date >= 2024-09-23).
// NOTE: do NOT switch to "@prisma/client/edge" — Prisma 6+ rejects the
// `adapter` option when imported via the /edge endpoint
// (PrismaClientValidationError).
import { PrismaClient } from "@prisma/client";
import { PrismaNeonHTTP } from "@prisma/adapter-neon";

/**
 * ============================================================================
 *  DATABASE CLIENT — Universal (works on ANY hosting platform)
 * ============================================================================
 *
 * Uses PrismaNeonHTTP driver adapter — HTTP-based (fetch) database driver:
 *   ✅ Vercel (Node.js serverless functions)
 *   ✅ Cloudflare Pages/Workers (edge runtime — HTTP-based, no TCP needed)
 *   ✅ Netlify (serverless functions)
 *   ✅ Railway / Render / any Node.js server
 *   ✅ Local development
 *
 * Why HTTP adapter?
 *   - Standard Prisma uses a Rust query engine with TCP connections —
 *     this FAILS on edge runtimes (Cloudflare Workers has no raw TCP).
 *   - PrismaNeonHTTP uses HTTP requests via the Neon serverless driver —
 *     works anywhere fetch() works. No WebSocket, no TCP, no native engine.
 *   - Same DATABASE_URL (Neon PostgreSQL), same data, zero changes.
 *
 * LAZY INITIALIZATION:
 *   The client is created on first QUERY, not at import time. This means
 *   `next build` works on any host even without DATABASE_URL at build time
 *   — env vars are only needed when the API routes actually run.
 *
 * Requirements:
 *   - DATABASE_URL env var (runtime): Neon pooled connection string
 *     postgresql://user:pass@ep-xxx-pooler.aws.neon.tech/db?sslmode=require
 *   - prisma/schema.prisma: previewFeatures = ["driverAdapters"]
 * ============================================================================
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString || connectionString.startsWith("file:")) {
    throw new Error(
      "[db] DATABASE_URL must be a Neon PostgreSQL connection string " +
        "(postgresql://...). Current value is missing or invalid. " +
        "Set it in your hosting platform's environment variables (runtime)."
    );
  }

  // HTTP-based driver — edge-compatible, serverless-friendly
  const adapter = new PrismaNeonHTTP(connectionString, {});

  return new PrismaClient({ adapter });
}

/**
 * Lazy Prisma client — creates the real client on first property access.
 * Build-time page data collection never triggers a connection.
 */
export const db: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    if (!globalForPrisma.prisma) {
      globalForPrisma.prisma = createPrismaClient();
    }
    return Reflect.get(globalForPrisma.prisma, prop, receiver);
  },
});
