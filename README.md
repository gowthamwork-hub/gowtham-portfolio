# Gowtham's Portfolio

Personal portfolio for Gowtham A — Senior React Native developer. Built with TanStack Start (React 19 + Vite 8), Tailwind CSS v4, and an AI-powered "Ask me" chat that answers questions about Gowtham's projects and experience.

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
  Gowtham_Resume_A.pdf    # Downloadable résumé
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

Set OPENAI_API_KEY on the server to enable chat. OPENAI_MODEL defaults to gpt-4.1-mini. Keep secrets out of client variables. For local development use an ignored .env file.

Set VITE_SITE_URL to your public origin before building for absolute canonical links and sitemap URLs.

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

Run npm ci, npm test and npm run build. Deploy the Nitro Cloudflare module and public assets together. Verify the home page, résumé, /sitemap.xml and /api/chat after deployment.

## Editing content

- **Projects, experience, services, contact links** — all in `src/routes/index.tsx`.
- **AI personality/facts** — `src/lib/ai/profile.server.ts` (the chat only answers from these facts).
- **Head metadata** — `src/routes/__root.tsx` (sitewide) and `src/routes/index.tsx` (page).
- **Sitemap URLs** — `src/lib/sitemap.ts`.
