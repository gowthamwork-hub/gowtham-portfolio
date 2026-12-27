# AI-Powered Developer Portfolio

## Deployment and maintenance guide

**Project:** Gowtham Portfolio  
**Live website:** https://gowthamwork-hub.github.io/gowtham-portfolio/  
**Repository:** https://github.com/gowthamwork-hub/gowtham-portfolio  
**Backend:** https://ask-gowtham-api.agowtham-work.workers.dev  
**Last documented:** 27 December 2026

## 1. Architecture

```mermaid
flowchart TD
 A[React + Vite portfolio] --> B[GitHub Pages]
 B -->|POST /api/chat| C[Cloudflare Worker]
 C --> D[Native Workers AI binding]
 D --> E[Llama 3.1 8B Instruct Fast]
 E --> C
 C -->|AI SDK UI message stream| B
```

The frontend is static. The Worker performs AI inference using the portfolio profile prompt and returns an AI SDK-compatible response. No OpenAI API key is required by the final implementation.

## 2. Frontend deployment

Project directory: `D:\gowtham-work`.

- `vite.github.config.ts`: standalone Vite configuration with React and Tailwind plugins, base `/gowtham-portfolio/`, output `dist-github`.
- `index.html`: loads `src/main.github.tsx`.
- `src/main.github.tsx`: imports `Portfolio` from `src/routes/index.tsx` and `./styles.css`.
- `src/routes/index.tsx`: exports `Portfolio`.
- `.github/workflows/deploy.yml`: GitHub Pages deployment workflow.
- `.gitignore`: exclude `dist-github/` and local secrets.

Build and preview:

```powershell
npx vite build --config vite.github.config.ts
npx vite preview --config vite.github.config.ts
```

In GitHub repository Settings → Pages, select **GitHub Actions** as the deployment source. Commit and push frontend changes to `main`, then check the Actions workflow.

In `src/lib/chat-store.ts`, configure `DefaultChatTransport` with:

```typescript
api: "https://ask-gowtham-api.agowtham-work.workers.dev/api/chat"
```

The static website cannot host the original server-side `/api/chat` route. The external Worker resolves the original HTTP 405 issue.

## 3. Cloudflare Worker setup

The existing Worker is named `ask-gowtham-api`. For a fresh local setup, run from the project root (skip initialization if the folder already exists):

```powershell
mkdir chat-worker
cd chat-worker
npm init -y
npm install ai
npm install -D wrangler typescript @cloudflare/workers-types
mkdir src
Copy-Item ../src/lib/ai/profile.server.ts ./src/profile.ts
npx wrangler login
```

Keep `PROFILE_PROMPT` server-side and ensure it contains only information intended for public disclosure.

### wrangler.jsonc

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "ask-gowtham-api",
  "main": "src/index.ts",
  "compatibility_date": "2026-12-27",
  "compatibility_flags": ["nodejs_compat"],
  "workers_dev": true,
  "preview_urls": false,
  "observability": { "enabled": true },
  "ai": { "binding": "AI" },
  "vars": {
    "ALLOWED_ORIGIN": "https://gowthamwork-hub.github.io"
  },
  "ratelimits": [{
    "name": "CHAT_RATE_LIMITER",
    "namespace_id": "1001",
    "simple": { "limit": 5, "period": 60 }
  }]
}
```

### src/index.ts — final working approach

The following reconstructs the implementation supplied during troubleshooting. The successful screenshot confirms the native AI approach; this document is not a fresh inspection of the repository.

```typescript
import {
  createUIMessageStream,
  createUIMessageStreamResponse,
  type UIMessage,
} from "ai";
import { PROFILE_PROMPT } from "./profile";

interface Env {
  AI: Ai;
  ALLOWED_ORIGIN: string;
  CHAT_RATE_LIMITER: {
    limit(options: { key: string }): Promise<{ success: boolean }>;
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const corsHeaders = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    const respond = (message: string, status = 200) =>
      new Response(message, { status, headers: corsHeaders });

    if (origin && origin !== env.ALLOWED_ORIGIN)
      return respond("Forbidden origin.", 403);
    if (request.method === "OPTIONS")
      return new Response(null, { status: 204, headers: corsHeaders });
    const url = new URL(request.url);
    if (url.pathname === "/" && request.method === "GET")
      return respond("Ask Gowtham Native Cloudflare AI v2");
    if (url.pathname !== "/api/chat") return respond("Not found.", 404);
    if (request.method !== "POST") return respond("Method not allowed.", 405);
    if (!env.AI || !env.CHAT_RATE_LIMITER)
      return respond("AI is not configured.", 503);

    try {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const { success } = await env.CHAT_RATE_LIMITER.limit({ key: ip });
      if (!success) return respond("Too many requests. Try again later.", 429);
      const raw = await request.text();
      if (new TextEncoder().encode(raw).length > 32000)
        return respond("Request too large.", 413);
      let body;
      try { body = JSON.parse(raw); }
      catch { return respond("Invalid JSON.", 400); }
      if (!Array.isArray(body?.messages) || body.messages.length === 0)
        return respond("Invalid messages.", 400);
      const messages: UIMessage[] = body.messages.slice(-10);
      for (const message of messages) {
        if (!message || !["user", "assistant"].includes(message.role) ||
            !Array.isArray(message.parts) || message.parts.some(part =>
              !part || !(part.type === "step-start" ||
                (part.type === "text" && typeof part.text === "string" &&
                 part.text.length <= 2000))))
          return respond("Invalid message content.", 400);
      }
      const conversation = messages.map(message => ({
        role: message.role as "user" | "assistant",
        content: message.parts.filter(part => part.type === "text")
          .map(part => part.text).join(""),
      }));
      const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct-fast", {
        messages: [{ role: "system", content: PROFILE_PROMPT }, ...conversation],
        stream: false,
        max_tokens: 350,
        temperature: 0.3,
      });
      const answer = (result as { response?: string }).response;
      if (typeof answer !== "string" || !answer.trim())
        return respond("AI returned an empty response.", 502);
      console.log("Native AI response received", { length: answer.length });
      const stream = createUIMessageStream({
        execute: ({ writer }) => {
          const id = crypto.randomUUID();
          writer.write({ type: "start" });
          writer.write({ type: "text-start", id });
          writer.write({ type: "text-delta", id, delta: answer });
          writer.write({ type: "text-end", id });
          writer.write({ type: "finish" });
        },
      });
      return createUIMessageStreamResponse({ stream, headers: corsHeaders });
    } catch (error) {
      console.error("Native AI request failed", error);
      return respond("The assistant is temporarily unavailable.", 500);
    }
  },
};
```

## 4. Build, deploy and monitor

Run from `D:\gowtham-work\chat-worker`:

```powershell
npx wrangler deploy --config ./wrangler.jsonc --dry-run
npx wrangler deploy --config ./wrangler.jsonc
npx wrangler tail --config ./wrangler.jsonc
```

Always specify the configuration explicitly: automatic discovery previously picked up a parent Wrangler deployment configuration pointing to a missing Nitro output.

Open the Worker root URL and confirm `Ask Gowtham Native Cloudflare AI v2`. Backend-only deployments do not require a GitHub Pages rebuild.

## 5. Troubleshooting history

| Issue | Resolution |
|---|---|
| Blank GitHub Pages site | Correct Vite base and static entry point; use GitHub Actions deployment |
| Missing Portfolio export | Add named export |
| HTTP 405 on chat | Move backend to Cloudflare Worker |
| OpenAI 401 | Use actual secret key, not tracking ID or terminal command |
| OpenAI 429, no credits | Migrate to Workers AI |
| Cloudflare error 5028 | Replace deprecated Llama model with `-fast` variant |
| Duplicated text chunks | Bypass third-party provider using native non-streaming `env.AI.run()` |

Backend logs showed duplicate chunks before rendering. Native inference resolved the visible duplication. The exact internal provider defect was not isolated.

## 6. Final cleanup (pending confirmation)

Only inside the Worker directory:

```powershell
npm uninstall @ai-sdk/openai workers-ai-provider
npx wrangler secret delete OPENAI_API_KEY --config ./wrangler.jsonc
npx wrangler deploy --config ./wrangler.jsonc --dry-run
npx wrangler deploy --config ./wrangler.jsonc
```

Revoke unused OpenAI keys in the provider dashboard. Do not commit secrets, `.env` files, `.dev.vars`, `node_modules`, or build outputs. Commit Worker source, configuration and lockfile after reviewing `git status` and checking for secrets.

## 7. Verification checklist

- [x] Portfolio hosted on GitHub Pages.
- [x] Worker receives frontend requests.
- [x] Native Workers AI generates a clean response (user-confirmed screenshot).
- [ ] Test professional experience, skills, projects and contact questions.
- [ ] Test multi-turn follow-up questions and conversation reset.
- [ ] Check factual accuracy against the profile prompt.
- [ ] Confirm cleanup and redeployment.
- [ ] Verify account plan, usage and quota in Cloudflare dashboard.

## 8. Cost, security and limitations

- Intended operating cost: zero within the applicable free-plan allocations. Pricing and model availability can change.
- The response appears all at once; progressive model streaming is intentionally disabled.
- Rate limit: five requests per minute per IP; this is not a global quota cap or authentication mechanism.
- CORS restricts browser origins but does not prevent direct API calls.
- History is limited to ten messages; text parts to 2,000 characters; request check to 32,000 bytes; output to 350 tokens.
- The request size check happens after reading the body; consider enforcing a bounded read for stronger abuse protection.
- Long assistant messages may exceed the text-part validation limit in later turns; test and adjust if needed.
- AI may produce incorrect details. Keep the profile prompt accurate and public-only, and avoid logging full conversations.
- Consider global usage controls and abuse protection before promoting the site widely.

## 9. Official references

- GitHub Pages: https://docs.github.com/en/pages
- Workers AI: https://developers.cloudflare.com/workers-ai/
- Model catalog: https://developers.cloudflare.com/workers-ai/models/
- Pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Wrangler: https://developers.cloudflare.com/workers/wrangler/
- AI SDK: https://ai-sdk.dev/docs
