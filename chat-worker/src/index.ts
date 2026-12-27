import { createOpenAI } from "@ai-sdk/openai";
import {
  convertToModelMessages,
  streamText,
  type UIMessage,
} from "ai";
import { PROFILE_PROMPT } from "./profile";

interface Env {
  OPENAI_API_KEY: string;
  OPENAI_MODEL: string;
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
      return respond("Ask Gowtham API is running.");
    }

    if (url.pathname !== "/api/chat") {
      return respond("Not found.", 404);
    }

    if (request.method !== "POST") {
      return respond("Method not allowed.", 405);
    }

    if (!env.OPENAI_API_KEY || !env.CHAT_RATE_LIMITER) {
      return respond("AI is not configured.", 503);
    }

    try {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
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

      const body = JSON.parse(raw);

      if (
        !Array.isArray(body.messages) ||
        body.messages.length === 0
      ) {
        return respond("Invalid messages.", 400);
      }

      const messages: UIMessage[] = body.messages.slice(-20);

      for (const message of messages) {
        if (
          !["user", "assistant"].includes(message.role) ||
          !Array.isArray(message.parts) ||
          message.parts.some(
            (part) =>
              part.type !== "text" ||
              typeof part.text !== "string" ||
              part.text.length > 2000
          )
        ) {
          return respond("Invalid message content.", 400);
        }
      }

      const provider = createOpenAI({
        apiKey: env.OPENAI_API_KEY,
      });

      const result = streamText({
        model: provider.responses(
          env.OPENAI_MODEL || "gpt-4.1-mini"
        ),
        system: PROFILE_PROMPT,
        messages: await convertToModelMessages(messages),
        maxOutputTokens: 500,
        abortSignal: request.signal,
        providerOptions: {
          openai: { store: false },
        },
      });

      return result.toUIMessageStreamResponse({
        originalMessages: messages,
        headers: corsHeaders,
        onError: () =>
          "The assistant is temporarily unavailable. Please try again.",
      });
    } catch {
      return respond("Unable to process the request.", 500);
    }
  },
};