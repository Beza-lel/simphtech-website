# Simph Tech website

The site at https://www.simphtech.com. Next.js 16, built with vinext and deployed on Cloudflare Workers.

## Getting started

Needs [Bun](https://bun.sh) and Node 22.12 or newer.

```sh
bun install
bun run dev
```

Open http://localhost:3000.

## Before you open a PR

```sh
bun run lint
bun x tsc --noEmit
bun x vite build
```

## Deploying

Merging into `main` deploys to production through Cloudflare Workers Builds. See [AGENTS.md](AGENTS.md) for previews, media hosting and project conventions.
