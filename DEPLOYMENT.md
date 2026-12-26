# Deployment Guide — Shree Shyam Tour & Travels

Current stack: **Next.js 15.5.31 + Prisma (Neon PostgreSQL) + Resend email**.
The repo deploys unchanged to **Cloudflare Workers (primary)** and
**Vercel (secondary)** — same code, same database, same data.

- **Cloudflare (live):** https://shree-shyama-shyam-tour-travel.lunovixstudioofficial.workers.dev
- **Database:** Neon PostgreSQL (pooled connection string) — see `CLOUDFLARE_DEPLOY.md`
  for the Cloudflare-specific deep-dive.

---

## Required environment variables (all platforms)

| Variable | Value |
|---|---|
| `DATABASE_URL` | `postgresql://neondb_owner:...@ep-long-butterfly-...-pooler...neon.tech/neondb?sslmode=require` |
| `RESEND_API_KEY` | `re_...` |
| `RESEND_FROM_EMAIL` | `Shree Shyam Travels <noreply@shreeshyamtourandtravel.com>` (after domain verification) or `Shree Shyam Travels <onboarding@resend.dev>` (testing) |
| `OWNER_NOTIFY_EMAIL` | `booking@shreeshyamtourandtravel.com` (or the Resend signup email while testing) |

Local development: put them in `.env` (git-ignored). Cloudflare local preview:
`.dev.vars` (git-ignored).

---

## 1. Cloudflare Workers (primary — GitHub auto-deploy)

The repo is a Workers project (see `wrangler.jsonc` + `open-next.config.ts`).

**Dashboard settings** (Worker → Settings → Build):

| Setting | Value |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx wrangler deploy`  (or `npx opennextjs-cloudflare deploy` — both work) |

**Dashboard secrets** (Worker → Settings → Variables and Secrets — add once,
persist across all future deploys):

| Variable | Value |
|---|---|
| `DATABASE_URL` | Neon **pooled** connection string (`postgresql://...-pooler...neon.tech/neondb?sslmode=require`) |
| `RESEND_API_KEY` | `re_...` (from Resend dashboard) |
| `RESEND_FROM_EMAIL` | `Shree Shyam Travels <onboarding@resend.dev>` (testing) → switch to `<noreply@shreeshyamtourandtravel.com>` after domain verification |
| `OWNER_NOTIFY_EMAIL` | `lunovixstudioofficial@gmail.com` (testing) → `booking@shreeshyamtourandtravel.com` after domain verification |

Pushing to `main` triggers build + deploy. A safety net exists too: even if the
dashboard build command is empty/wrong, `wrangler deploy` runs the OpenNext
build itself (via `build.command` in `wrangler.jsonc`).

### Troubleshooting — the two failed CI builds (26 Dec 2026)

| What the dashboard ran | Why it failed |
|---|---|
| Build: `bun run build` + Deploy: `npx wrangler deploy` | `bun run build` is the plain Next.js build — it does **not** produce `.open-next/worker.js`, so `wrangler deploy` failed with *"Missing entry-point to Worker script"*. |
| Build: `bunx @cloudflare/next-on-pages@1` | That is the **Cloudflare Pages** adapter. It requires `export const runtime = 'edge'` on every API route; this project deliberately uses the Node.js runtime (Prisma + bcryptjs), so the build was rejected with *"Failed to produce a Cloudflare Pages build"*. |

**The correct build command is `npx opennextjs-cloudflare build`** — verified
to produce `.open-next/worker.js` locally and on CI (wrangler 4.x,
`compatibility_date 2024-09-23`, `nodejs_compat`). Runtime was also verified
with `wrangler dev` (workerd): homepage renders, `/api/enquiries` POST wrote to
Neon and sent the owner email via Resend. Worker bundle: ~2.1 MB gzip (under
the 3 MB free-plan limit).

CLI alternative:

```bash
npm run build:cloudflare     # prisma generate && opennextjs-cloudflare build
npm run deploy:cloudflare    # opennextjs-cloudflare deploy
```

## 2. Vercel (secondary)

1. Import the GitHub repo (framework preset auto-detects **Next.js**)
2. Add the environment variables above
3. Deploy — no build command changes needed (`package.json` `build` script =
   `prisma generate && next build`, Prisma uses the same Neon HTTP driver
   adapter, which works on Vercel's Node.js runtime)

## 3. Any other Node.js host (Railway / Render / Hostinger / VPS)

```bash
npm install
npm run build          # prisma generate && next build
npm start              # next start (needs the env vars above)
```

---

## Database

- Schema: `prisma/schema.prisma` (PostgreSQL, Neon). Tables: `Enquiry`,
  `BlogPost`, `Offer`, `Setting`.
- Prisma runs with the **`PrismaNeonHTTP` driver adapter** (`src/lib/db.ts`) —
  queries travel over HTTPS instead of TCP, which is why the same client works
  on Cloudflare's workerd, Vercel's Node runtime, and local dev.
- Schema changes: `npm run db:push` (run locally with the production
  `DATABASE_URL`). Data is never reset by deploys.

## Email (Resend)

- Enquiry form sends **two** emails: customer confirmation + owner notification.
- Until `shreeshyamtourandtravel.com` is verified on Resend, keep
  `RESEND_FROM_EMAIL=...<onboarding@resend.dev>` and set `OWNER_NOTIFY_EMAIL`
  to the Resend signup email (testing mode — customer emails are skipped).
- Health check: `GET /api/enquiries` on the deployed site reports the email
  config status.
- Verified on workerd 26 Dec 2026: enquiry POST → Neon write OK + owner email
  delivered (Resend messageId returned). Customer email auto-skipped until the
  domain is verified (testing mode).

---

## Site structure note

This is a **single-page site**: `/packages`, `/about`, `/contact`, `/admin`
and every other unknown path are rewritten to `/` (see `rewrites()` in
`next.config.ts`) — the sections live on the homepage. A 404 status for
`/blog` (bare path) is expected; blog files are served from `public/blog/`.
