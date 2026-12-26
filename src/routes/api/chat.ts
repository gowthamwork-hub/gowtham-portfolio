import { createFileRoute } from "@tanstack/react-router";
import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { PROFILE_PROMPT } from "@/lib/ai/profile.server";

export const Route = createFileRoute("/api/chat")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) return new Response("AI is not configured.", { status: 503 });

        let messages: UIMessage[];
        try {
          const body = (await request.json()) as { messages?: UIMessage[] };
          if (!Array.isArray(body.messages) || body.messages.length === 0) throw new Error();
          messages = body.messages.slice(-20);
        } catch {
          return new Response("Invalid request.", { status: 400 });
        }

        const provider = createOpenAI({ apiKey });

        const result = streamText({
          model: provider.responses(process.env.OPENAI_MODEL || "gpt-4.1-mini"),
          system: PROFILE_PROMPT,
          messages: await convertToModelMessages(messages),
          abortSignal: request.signal,
          providerOptions: { openai: { store: false } },
        });

        return result.toUIMessageStreamResponse({
          originalMessages: messages,
          onError: (err) => {
            const status = (err as { statusCode?: number })?.statusCode;
            if (status === 429)
              return "Too many questions right now — please try again in a moment.";
            if (status === 402)
              return "The assistant is temporarily unavailable. Please try again later.";
            return "Sorry, something went wrong. Please try again.";
          },
        });
      },
    },
  },
});
