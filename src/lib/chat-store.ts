import { Chat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";

const KEY = "ask-gowtham-chat-v1";

// One shared conversation for the floating and inline chat, saved in the visitor's browser.
export const sharedChat = new Chat<UIMessage>({
  id: "ask-gowtham",
  transport: new DefaultChatTransport({
  api: "https://ask-gowtham-api.agowtham-work.workers.dev/api/chat",
}),
});

let restored = false;
export function restoreChat() {
  if (restored || typeof window === "undefined") return;
  restored = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw && sharedChat.messages.length === 0) sharedChat.messages = JSON.parse(raw);
  } catch {
    /* ignore */
  }
}

export function saveChat(messages: UIMessage[]) {
  if (!restored) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(messages.slice(-50)));
  } catch {
    /* ignore */
  }
}

export function clearChat() {
  sharedChat.messages = [];
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
