# Simph Tech website: agent instructions

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Stack

- Next.js 16 App Router with `cacheComponents` and the React Compiler, built for Cloudflare Workers with **vinext** (`vite.config.ts`, `cloudflare.config.ts`).
- Tailwind CSS 4, motion (`motion/react`), shadcn/ui primitives in `components/ui`.
- Package manager: **Bun**. Use `bun install`, `bun run <script>` and `bun x <tool>`. Don't add npm, yarn or pnpm lockfiles.
- Lint and format: **Ultracite** (Biome). Rules live in `biome.jsonc` and `.cursor/rules/`.

## Commands

| Task | Command |
|------|---------|
| Dev server (Next) | `bun run dev` |
| Dev server (Workers runtime) | `bun run dev:vinext` |
| Lint | `bun run lint` |
| Fix lint and format | `bun run lint:fix` |
| Type check | `bun x tsc --noEmit` |
| Production build (what Cloudflare runs) | `bun x vite build` |
| Check image sizes | `bun run images:check` |

Run lint, the type check and `bun x vite build` before opening a PR. A pre-commit hook (lint-staged) runs `ultracite fix` on staged files.

## Deploying

Cloudflare Workers Builds is connected to `main` of this repo. **Merging a PR into `main` deploys to https://www.simphtech.com.** Don't deploy by hand.

To share a preview of a branch, build it and upload a version without promoting it:

```sh
bun x vite build
cf workers versions create --prebuilt --preview-alias <branch-name>
```

This prints a `https://<alias>-simph-tech-revamp.<account>.workers.dev` link.

## Conventions

- File names are kebab-case (`case-study-card.tsx`); components are PascalCase.
- Case study content lives in `lib/case-studies.ts`. Headline drafts are in `docs/CASE-STUDIES.md`.
- Images go in `public/images/`. Run `bun run images:optimize` on new ones.
- Videos don't go in the repo: Workers static assets cap files at 25 MiB. Compress them (H.264, 1920 px wide, `-crf 22 -movflags +faststart`) and upload to the `simph-tech-media` R2 bucket. They're served from `https://media.simphtech.com/`.
- Animations must respect reduced motion. `MotionProvider` sets `reducedMotion="user"`; check `useReducedMotion()` for anything driven by JavaScript.
- Every page sets `alternates.canonical` and Open Graph metadata. Structured data goes through `components/json-ld.tsx`.
- The contact form posts to `app/api/contact/route.ts`, which sends mail with Resend (`emails/`). Secrets are Worker secrets, never committed.
