"use client";

import { useMutation } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { isApiError } from "@/lib/apiError";
import { chatWarnThreshold, maxChatMessages } from "../chat-widget.constants";
import type { TChatMessage } from "../chat-widget.types";
import { sendMessage } from "./chat-widget.service";

const unavailableMessage = "The assistant is not available right now. Try again in a moment.";

function failureMessage(error: unknown) {
  if (isApiError(error)) {
    if (error.kind === "rate-limited") return "Too many questions. Wait a moment and try again.";
    if (error.kind === "validation") return "That message could not be sent. Try rephrasing it.";
    if (error.status === 0) return error.message;
  }
  return unavailableMessage;
}

// The conversation lives in the widget, so it survives closing the panel and ends on a company
// switch or "New chat".
export function useChatWidget() {
  const [messages, setMessages] = useState<TChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);
  // A scroll request is a counter plus the behaviour to use, so the list reacts without a DOM ref here.
  const [scrollNonce, setScrollNonce] = useState(0);
  const [scrollBehavior, setScrollBehavior] = useState<ScrollBehavior>("auto");
  // Bumped on every new conversation; a reply that arrives for an older one is dropped.
  const epochRef = useRef(0);
  // Set synchronously so a second click in the same tick is a no-op.
  const isSendingRef = useRef(false);
  const { mutateAsync } = useMutation({ mutationFn: sendMessage });

  const requestScroll = useCallback((behavior: ScrollBehavior) => {
    setScrollBehavior(behavior);
    setScrollNonce((nonce) => nonce + 1);
  }, []);

  // A completed exchange adds two turns, but a failed send leaves its question without an answer
  // (odd count), so require the whole next exchange to fit instead of comparing with `>=`.
  const messageCount = messages.length;
  const isLimitReached = messageCount + 2 > maxChatMessages;
  const isNearLimit = messageCount >= chatWarnThreshold && !isLimitReached;
  const remainingMessages = Math.max(maxChatMessages - messageCount, 0);

  const startNewConversation = useCallback(() => {
    epochRef.current += 1;
    setMessages([]);
    setShowScrollToBottom(false);
    isSendingRef.current = false;
    setIsSending(false);
  }, []);

  // One path for the composer and the suggestion chips. Returns whether the text was accepted, so
  // the composer keeps the draft when it was not.
  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (text === "" || isSendingRef.current || isLimitReached) return false;
      if (navigator.onLine === false) {
        toast.error("No internet connection");
        return false;
      }

      const question: TChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        text,
        suggestions: [],
      };
      // Older follow-up suggestions go stale the moment anything is sent.
      const next = [
        ...messages.map((message) =>
          message.suggestions.length > 0 ? { ...message, suggestions: [] } : message,
        ),
        question,
      ];
      setMessages(next);
      isSendingRef.current = true;
      setIsSending(true);
      requestScroll("smooth");

      const epoch = epochRef.current;
      void (async () => {
        try {
          const reply = await mutateAsync(
            next.map(({ role, text: turnText }) => ({ role, text: turnText })),
          );
          if (epochRef.current !== epoch) return;
          setMessages((current) => [
            ...current,
            {
              id: crypto.randomUUID(),
              role: "assistant",
              text: reply.text,
              table: reply.table,
              suggestions: reply.suggestions ?? [],
            },
          ]);
          requestScroll("smooth");
        } catch (error) {
          // The question stays in the conversation so it is not lost.
          if (epochRef.current === epoch) toast.error(failureMessage(error));
        } finally {
          if (epochRef.current === epoch) {
            isSendingRef.current = false;
            setIsSending(false);
          }
        }
      })();

      return true;
    },
    [isLimitReached, messages, mutateAsync, requestScroll],
  );

  return {
    messages,
    isSending,
    send,
    isLimitReached,
    isNearLimit,
    remainingMessages,
    startNewConversation,
    scrollNonce,
    scrollBehavior,
    showScrollToBottom,
    setShowScrollToBottom,
    requestScroll,
  };
}
