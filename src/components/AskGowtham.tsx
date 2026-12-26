import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { MessageCircleQuestion, RotateCcw, X } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { clearChat, restoreChat, saveChat, sharedChat } from "@/lib/chat-store";

const SUGGESTIONS = [
  "What apps has Gowtham shipped?",
  "Tell me about the chit-fund platform",
  "What's his tech stack?",
];

function ChatPanel({ autoFocus, onClose }: { autoFocus?: boolean; onClose?: () => void }) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { messages, sendMessage, status, stop, error } = useChat({ chat: sharedChat });
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    restoreChat();
    if (status === "ready" || status === "error") saveChat(sharedChat.messages);
  }, [messages, status]);

  useEffect(() => {
    if (autoFocus && !busy) textareaRef.current?.focus();
  }, [autoFocus, busy]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    sendMessage({ text: t });
    setInput("");
  };

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b px-4 py-3 text-left">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full bg-accent/15 font-display text-sm font-bold text-accent">
            G
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-foreground">Ask about my work</p>
            <p className="text-[11px] text-foreground/50">AI-powered · projects & experience</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              onClick={() => !busy && clearChat()}
              aria-label="New conversation"
              title="New conversation"
              className="rounded-lg p-2.5 text-foreground/60 hover:bg-foreground/10 sm:p-1.5"
            >
              <RotateCcw className="size-5 sm:size-4" />
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close chat"
              className="rounded-lg p-2.5 text-foreground/60 hover:bg-foreground/10 sm:p-1.5"
            >
              <X className="size-5 sm:size-4" />
            </button>
          )}
        </div>
      </div>

      <Conversation className="flex-1 text-left">
        <ConversationContent className="gap-4 px-4">
          {messages.length === 0 ? (
            <ConversationEmptyState
              title="Hi! Ask me anything"
              description="About Gowtham's apps, experience or skills."
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <p className="font-display text-sm font-semibold">Hi! Ask me anything</p>
                <p className="text-xs text-foreground/50">
                  About Gowtham's apps, experience or skills.
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border bg-foreground/5 px-3 py-1.5 text-xs text-foreground/80 hover:bg-foreground/10"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </ConversationEmptyState>
          ) : (
            messages.map((m) => (
              <Message key={m.id} from={m.role}>
                <MessageContent
                  className={
                    m.role === "user"
                      ? "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground"
                      : "bg-transparent text-sm"
                  }
                >
                  {m.parts.map((p, i) =>
                    p.type === "text" ? (
                      m.role === "assistant" ? (
                        <MessageResponse key={i}>{p.text}</MessageResponse>
                      ) : (
                        <span key={i}>{p.text}</span>
                      )
                    ) : null,
                  )}
                </MessageContent>
              </Message>
            ))
          )}
          {status === "submitted" && <Shimmer className="text-sm">Thinking...</Shimmer>}
          {error && (
            <p className="text-xs text-destructive">
              {error.message || "Something went wrong. Please try again."}
            </p>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <PromptInput onSubmit={(msg) => send(msg.text ?? "")}>
          <PromptInputBody>
            <PromptInputTextarea
              ref={textareaRef}
              aria-label="Message Gowtham's AI assistant"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills…"
              className="min-h-10 text-sm"
            />
          </PromptInputBody>
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit status={status} onStop={stop} disabled={!busy && !input.trim()} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}

function useRestoredChat() {
  useEffect(() => restoreChat(), []);
}

export function AskGowthamInline() {
  useRestoredChat();
  return (
    <div className="mx-auto mt-10 h-[460px] max-w-2xl overflow-hidden rounded-2xl border bg-background/80">
      <ChatPanel />
    </div>
  );
}

export function AskGowtham() {
  useRestoredChat();
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background sm:inset-auto sm:bottom-4 sm:right-4 sm:block sm:h-[min(560px,calc(100dvh-2rem))] sm:w-[min(400px,calc(100vw-2rem))] sm:overflow-hidden sm:rounded-2xl sm:border sm:shadow-2xl">
          <ChatPanel autoFocus onClose={() => setOpen(false)} />
        </div>
      )}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Ask about Gowtham"
          className="fixed bottom-5 right-4 z-50 flex min-h-12 items-center gap-2 rounded-full bg-accent px-3.5 py-3.5 font-display text-base font-semibold text-accent-foreground shadow-lg transition hover:scale-105 sm:min-h-0 sm:px-5 sm:text-sm"
        >
          <MessageCircleQuestion className="size-5" />
          <span className="hidden sm:inline">Ask me</span>
        </button>
      )}
    </>
  );
}
