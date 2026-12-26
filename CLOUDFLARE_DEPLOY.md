# Cloudflare Workers Deployment Guide (OpenNext)

This project is now a **Cloudflare Workers** project. It deploys the full
Next.js app (pages + API routes) as a single Worker using the official
[`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare) adapter.

**Live URL:** https://shree-shyama-shyam-tour-travel.lunovixstudioofficial.workers.dev

---

## Architecture

| Piece | What it does |
|---|---|
| `wrangler.jsonc` | Workers config — `main: .open-next/worker.js`, `nodejs_compat`, compat date `2024-09-23` |
| `open-next.config.ts` | OpenNext adapter config (default, no R2 cache needed) |
| `src/lib/db.ts` | Prisma + `PrismaNeonHTTP` driver adapter — talks to Neon PostgreSQL over HTTP (no TCP), works on Workers |
| `src/lib/password.ts` | `bcryptjs` (pure JS) — no native module, safe on Workers |

Runtime env vars (set in Cloudflare dashboard, **not** committed to git):

```
DATABASE_URL        = postgresql://neondb_owner:...@ep-long-butterfly-...-pooler...neon.tech/neondb?sslmode=require
RESEND_API_KEY      = re_...
RESEND_FROM_EMAIL   = Shree Shyam Travels <noreply@shreeshyamtourandtravel.com>
OWNER_NOTIFY_EMAIL  = booking@shreeshyamtourandtravel.com
```

---

## Build & Deploy

### Via Cloudflare dashboard (Workers Builds — connected to GitHub)

In the Worker → **Settings** → **Build** (or the deploy configuration screen):

| Setting | Value |
|---|---|
| **Build command** | `npx opennextjs-cloudflare build` |
| **Deploy command** | `npx opennextjs-cloudflare deploy` |
| **Root directory** | (leave empty) |
| **Branch** | `main` |

Every push to `main` rebuilds and deploys automatically.

### Via CLI (manual)

```bash
npm install
npx opennextjs-cloudflare build   # next build + OpenNext bundling
npx opennextjs-cloudflare deploy  # wrangler deploy
```

Or shorter with the repo scripts:

```bash
npm run build:cloudflare
npm run deploy:cloudflare
```

### Local preview (before deploying)

```bash
npm run build:cloudflare
npm run preview:cloudflare     # wrangler dev — runs workerd locally
```

Local env vars for preview go in `.dev.vars` (git-ignored):

```
DATABASE_URL=postgresql://...
RESEND_API_KEY=re_...
```

---

## Important technical notes (why things are set this way)

1. **`compatibility_date = "2024-09-23"`** — enables `nodejs_compat` v2.
   The Next.js bundle imports `async_hooks`; with older dates API routes
   crash at runtime with `Error: No such module "async_hooks"`.
2. **No `runtime = "edge"` in API routes** — OpenNext requires API routes to
   use the default Node.js runtime. Prisma works here because the
   `driverAdapters` preview feature switches the query engine to WASM, which
   runs inside workerd.
3. **Do NOT import `PrismaClient` from `@prisma/client/edge`** — Prisma 6+
   rejects the `adapter` option on the `/edge` endpoint
   (`PrismaClientValidationError`). Standard `@prisma/client` import + adapter
   is the correct combination.
4. **Database is unchanged** — same Neon PostgreSQL, same schema, same data.
   The HTTP driver adapter only changes *how* queries travel (fetch instead
   of TCP).
5. **Node version** — Next.js 15.5.31 requires Node.js >= 18.18. Cloudflare
   Workers Builds default Node is fine.

---

## Troubleshooting

### Build fails: "cannot use the edge runtime"
Some API route has `export const runtime = "edge"`. Remove it — OpenNext
handles the runtime itself.

### Build fails: "Missing entry-point"
The old Pages-format config (`wrangler.toml` with `pages_build_output_dir`)
was removed. Make sure `wrangler.jsonc` with `"main": ".open-next/worker.js"`
is committed, and the dashboard build command is
`npx opennextjs-cloudflare build` (not `@cloudflare/next-on-pages` — that
produces a *Pages* bundle, which a Worker cannot deploy).

### API routes return 500 "No such module async_hooks"
Compatibility date is older than `2024-09-23`. It is pinned in
`wrangler.jsonc` — keep it at `2024-09-23` or newer.

### Emails not sending
Check `GET /api/enquiries` on the deployed site — it reports whether
`RESEND_API_KEY` is configured. Until the domain is verified on Resend,
set `RESEND_FROM_EMAIL=Shree Shyam Travels <onboarding@resend.dev>` and
`OWNER_NOTIFY_EMAIL` to the Resend signup email.

### Custom domain
Workers → **Settings** → **Domains & Routes** → add
`shreeshyamtourandtravel.com` (domain must be on Cloudflare DNS).
