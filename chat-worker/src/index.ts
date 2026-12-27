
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
    limit(options: { key: string }): Promise<{
      success: boolean;
    }>;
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
      new Response(message, {
        status,
        headers: corsHeaders,
      });

    if (origin && origin !== env.ALLOWED_ORIGIN) {
      return respond("Forbidden origin.", 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }

    const url = new URL(request.url);

    if (url.pathname === "/" && request.method === "GET") {
      return respond("Ask Gowtham Native Cloudflare AI v2");
    }

    if (url.pathname !== "/api/chat") {
      return respond("Not found.", 404);
    }

    if (request.method !== "POST") {
      return respond("Method not allowed.", 405);
    }

    if (!env.AI || !env.CHAT_RATE_LIMITER) {
      return respond("AI is not configured.", 503);
    }

    try {
      const ip =
        request.headers.get("CF-Connecting-IP") || "unknown";

      const { success } = await env.CHAT_RATE_LIMITER.limit({
        key: ip,
      });

      if (!success) {
        return respond("Too many requests. Try again later.", 429);
      }

      const raw = await request.text();

      if (new TextEncoder().encode(raw).length > 32000) {
        return respond("Request too large.", 413);
      }

      let body;

      try {
        body = JSON.parse(raw);
      } catch {
        return respond("Invalid JSON.", 400);
      }

      if (
        !Array.isArray(body?.messages) ||
        body.messages.length === 0
      ) {
        return respond("Invalid messages.", 400);
      }

      const messages: UIMessage[] = body.messages.slice(-10);

      for (const message of messages) {
        if (
          !message ||
          !["user", "assistant"].includes(message.role) ||
          !Array.isArray(message.parts) ||
          message.parts.some(
            (part) =>
              !part ||
              !(
                part.type === "step-start" ||
                (
                  part.type === "text" &&
                  typeof part.text === "string" &&
                  part.text.length <= 2000
                )
              )
          )
        ) {
          return respond("Invalid message content.", 400);
        }
      }

      const conversation = messages.map((message) => ({
        role: message.role as "user" | "assistant",
        content: message.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join(""),
      }));

      // Direct Cloudflare AI call.
      // No third-party provider streaming.
      const result = await env.AI.run(
        "@cf/meta/llama-3.1-8b-instruct-fast",
        {
          messages: [
            {
              role: "system",
              content: PROFILE_PROMPT,
            },
            ...conversation,
          ],
          stream: false,
          max_tokens: 350,
          temperature: 0.3,
        }
      );

      const answer = (
        result as { response?: string }
      ).response;

      if (typeof answer !== "string" || !answer.trim()) {
        return respond("AI returned an empty response.", 502);
      }

      console.log("Native AI response received", {
        length: answer.length,
      });

      const stream = createUIMessageStream({
        execute: ({ writer }) => {
          const id = crypto.randomUUID();

          writer.write({
            type: "start",
          });

          writer.write({
            type: "text-start",
            id,
          });

          writer.write({
            type: "text-delta",
            id,
            delta: answer,
          });

          writer.write({
            type: "text-end",
            id,
          });

          writer.write({
            type: "finish",
          });
        },
      });

      return createUIMessageStreamResponse({
        stream,
        headers: corsHeaders,
      });
    } catch (error) {
      console.error("Native AI request failed", error);

      return respond(
        "The assistant is temporarily unavailable.",
        500
      );
    }
  },
};
