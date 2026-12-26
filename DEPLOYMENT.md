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
| Deploy command | `npx opennextjs-cloudflare deploy` |

Pushing to `main` triggers build + deploy. A safety net exists too: even if the
dashboard build command is empty/wrong, `wrangler deploy` runs the OpenNext
build itself (via `build.command` in `wrangler.jsonc`).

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
