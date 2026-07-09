---
name: Deploying one artifact from this pnpm monorepo to Vercel
description: How to publish a single artifact (e.g. a web holding page) to Vercel without the whole monorepo build failing
---

# Deploying a single artifact to Vercel

This repo is a pnpm workspace with multiple artifacts under `artifacts/*`. The root
`package.json` `build` script runs `pnpm run typecheck && pnpm -r --if-present run build`,
which builds **every** artifact. On Vercel that fails because sibling artifacts are not
Vercel-targets: `mockup-sandbox` (and other artifact vite configs) hard-throw when `PORT`
is unset, and `api-server` may have its own type/build errors. So a default Vercel import
of the repo root fails even though the target artifact builds fine on its own.

## The fix: a root `vercel.json`
A `vercel.json` at the repo root scopes the build to one artifact:
- `buildCommand`: `pnpm --filter @workspace/<artifact> run build`
- `outputDirectory`: `artifacts/<artifact>/dist/public` (vite outDir convention here)
- `framework`: `null` (so Vite preset defaults like `dist` don't override)
- `rewrites`: catch-all to `/index.html` for SPA routing

**Why:** install still runs at the workspace root (so `catalog:` versions resolve — that part
works), but only the target artifact is built, skipping the siblings that break.

## How to apply (Vercel dashboard)
- Keep **Root Directory = repo root** (`./`). `vercel.json` is only read from the Root
  Directory, so pointing Root Directory at the artifact subfolder makes Vercel ignore it.
- Leave preset / build command / output dir at defaults — `vercel.json` overrides them.

## Vite config portability
Artifact `vite.config.ts` files in this repo may `throw` if `PORT`/`BASE_PATH` are unset
(Replit runtime provides them). For external hosts, default them (`PORT ?? 5173`,
`BASE_PATH ?? '/'`) so `vite build` works without Replit env vars.
