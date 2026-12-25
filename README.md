# personal-site-2026

Jonathan Pe's portfolio, at [www.jonathanpe.com](https://www.jonathanpe.com).
Next.js, Tailwind CSS and shadcn, with content from Sanity, on Vercel.

## Getting started

Copy `.env.example` to `.env.local` and fill in the Sanity project ID. Set
`CONTENT_SOURCE="bundled"` to work without a connection to Sanity.

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000). Merging to `main`
deploys the site.

## Content

Jobs and projects are edited in the Studio at `/studio`. Published changes show
up on the site within about five minutes. Until something is published, the
site shows the copy in `src/content/bundled.ts`.

Job demos (`src/components/site/job-demo.tsx`) and project pictures
(`src/components/site/project-art.tsx`) are matched by slug, so changing a slug
in the Studio drops them until the code is updated too.

## Chat

The chat answers from the same content, through
[Vercel AI Gateway](https://vercel.com/docs/ai-gateway) and its free monthly
credit. To use it locally, set `AI_GATEWAY_API_KEY`. Buying gateway credits ends
the free monthly credit, so don't. Limits per message are in
`src/chat/limits.ts`; the limit per visitor is a firewall rule in Vercel.
