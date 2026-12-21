# CLAUDE.md

Benchmarking app (Next.js 14 App Router). Package name: `benchmark`.

## Stack

- Next.js 14.1.0, React 18, TypeScript, Tailwind, Radix UI (shadcn style, see `components.json`)
- tRPC v10 + TanStack Query (`src/lib/trpc`, `src/lib/server`)
- Drizzle ORM + Postgres (Neon serverless driver). Schema: `src/lib/db/schema`. Migrations: `src/lib/db/migrations`
- Auth: Lucia v3 (`src/lib/auth`)
- Env validation: `@t3-oss/env-nextjs` in `src/lib/env.mjs`
- Package manager: **pnpm** (`pnpm-lock.yaml`)

## Commands

- `pnpm dev` - run locally on http://localhost:3000
- `pnpm build` / `pnpm start` - normal Node build and run (used by Coolify)
- `pnpm lint`
- `pnpm db:generate` - create a migration from schema changes
- `pnpm db:migrate` - apply migrations (needs `DATABASE_URL`)
- `pnpm db:studio` - open Drizzle Studio

## Environment variables

- `DATABASE_URL` (required, Postgres connection string). Never commit it.
- `NODE_ENV` (defaults to `development`)

The env check runs at build time. The build fails if `DATABASE_URL` is missing.
In Coolify, set `DATABASE_URL` as a build variable AND a runtime variable.

## Deployment

### Current: Coolify (self-hosted)

- Dashboard: `https://coolifyaws.orennow.com` (Coolify v4.5.0)
- Path in Coolify: Root Team / Benchmarking / production / `benchmarking-app-p:main`
- Git source: GitHub app `combative-corncrake-kgww44gkws` (GitHub, OrenOfficial)
- Repository: `OrenOfficial/benchmarkingAppP`
- Branch: `main`
- Commit SHA: `HEAD` (each deploy builds the latest commit on `main`)
- Status seen: "Running (no healthcheck)". No healthcheck is set yet.

How to deploy: push to `main` on `OrenOfficial/benchmarkingAppP`, then press Deploy in Coolify
(or use a webhook / auto-deploy if turned on). Watch Deployment Logs and Runtime Logs in Coolify.

Notes for Coolify:
- Build with pnpm (`pnpm install && pnpm build`), start with `pnpm start`. Next.js listens on port 3000.
- Do NOT use `pnpm pages:build`, `pnpm preview` or `pnpm deploy` on Coolify. Those are for Cloudflare.
- Add a healthcheck (path `/`, port 3000) to remove the "no healthcheck" warning.

### Legacy: Cloudflare Pages

The repo still has Cloudflare files: `wrangler.toml`, `env.d.ts`, `@cloudflare/next-on-pages`,
and `setupDevPlatform()` in `next.config.mjs`. They only matter for `pages:build`, `preview` and `deploy`.
Keep them unless the team agrees to remove them.

## Conventions

- Use `@/` imports from `src/`.
- Change the DB by editing `src/lib/db/schema`, then run `pnpm db:generate` and `pnpm db:migrate`. Do not edit applied migrations.
- Keep secrets out of git. Use Coolify environment variables.
