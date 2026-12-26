# Gowtham's Portfolio

Personal portfolio for Gowtham A — Senior React Native developer. Built with TanStack Start (React 19 + Vite 7), Tailwind CSS v4, and an AI-powered "Ask me" chat that answers questions about Gowtham's projects and experience.

## Project structure

```
src/
  routes/
    __root.tsx          # Root layout, sitewide head tags, fonts
    index.tsx           # The portfolio page (all sections)
    api/chat.ts         # POST endpoint powering the AI chat
    sitemap[.]xml.ts    # Sitemap generator
  components/
    AskGowtham.tsx      # Floating AI chat (mobile responsive)
    ai-elements/        # Chat primitives (conversation, message, input)
    ui/                 # shadcn/ui components
  lib/
    chat-store.ts       # Chat history persistence (localStorage)
    ai/profile.server.ts  # Server-side profile facts used by the AI
    sitemap.ts          # Sitemap URL list
public/
  Gowtham_Resume.pdf    # Downloadable résumé
  robots.txt
```

## Prerequisites

- Node.js 20 or newer (or Bun 1.1+)
- npm, pnpm, or Bun as package manager

## Setup

```sh
# 1. Install dependencies
npm install        # or: bun install

# 2. Start the dev server
npm run dev        # or: bun run dev
```

The app runs at http://localhost:8080.

## Environment variables

| Variable | Where | Required | Purpose |
|----------|-------|----------|---------|
| `LOVABLE_API_KEY` | Server only | Yes for AI chat | Lovable AI Gateway key, read inside the chat server route (`src/routes/api/chat.ts`). Never expose it to the browser. |

Create a `.env` file in the project root for local development:

```sh
LOVABLE_API_KEY=your-api-key-here
```

The site's static content (projects, experience, résumé download, sitemap) works without any environment variable — only the AI chat requires `LOVABLE_API_KEY`.

When hosted on Lovable, the key is injected automatically at runtime; nothing to configure.

## Scripts

```sh
npm run dev        # Start dev server (http://localhost:8080)
npm run build      # Production build
npm run preview    # Preview the production build
npm run test       # Run tests (vitest)
npm run lint       # ESLint
npm run format     # Prettier
```

## Deployment

### Option 1 — Lovable (recommended)

1. Open the project in the Lovable editor.
2. Click **Publish**. The AI key is injected automatically — no manual env setup.

To connect a custom domain: **Project settings → Domains** in the Lovable editor.

### Option 2 — Self-host

The template targets a Cloudflare Workers-style edge runtime (Nitro). Build and deploy with any Nitro-compatible target:

```sh
npm install
npm run build
# Follow your hosting provider's Nitro/Cloudflare Workers deploy steps
```

Notes for self-hosting:

- Set `LOVABLE_API_KEY` as a server-side secret in your hosting dashboard (never in the browser bundle).
- The AI chat route is `POST /api/chat` and consumes `@ai-sdk/openai` through the Lovable AI Gateway (`ai.gateway.lovable.dev/v1`).
- Résumé download expects `public/Gowtham_Resume.pdf` to be present.

## Deployment checklist

Run through these before considering a deployment done:

### 1. Environment variables

- [ ] `LOVABLE_API_KEY` is set as a **server-side** secret (hosting dashboard or Lovable automatic injection) — never committed, never in the browser bundle.
- [ ] `.env` exists locally but is excluded from version control (check `.gitignore`).
- [ ] The AI chat answers a test question; if it errors, the key is missing or wrong.

### 2. Build output

- [ ] `npm run build` completes with no errors.
- [ ] `npm run test` and `npm run lint` pass.
- [ ] `dist/` (or the host's expected output folder) contains the built assets and `public/Gowtham_Resume.pdf` is included.
- [ ] `npm run preview` serves the production build locally and all sections render.

### 3. Live site

- [ ] The published URL loads the portfolio (check after publish — publishing is requested on click and typically goes live within about a minute).
- [ ] Résumé download delivers `Gowtham_Resume.pdf`.
- [ ] The "Ask me" chat responds correctly on the live URL.
- [ ] `/sitemap.xml` and `/robots.txt` are reachable.
- [ ] A deep link (e.g. `/sitemap.xml` route or a bookmarked section) loads without a 404 on refresh.

## Editing content

- **Projects, experience, services, contact links** — all in `src/routes/index.tsx`.
- **AI personality/facts** — `src/lib/ai/profile.server.ts` (the chat only answers from these facts).
- **Head metadata** — `src/routes/__root.tsx` (sitewide) and `src/routes/index.tsx` (page).
- **Sitemap URLs** — `src/lib/sitemap.ts`.
