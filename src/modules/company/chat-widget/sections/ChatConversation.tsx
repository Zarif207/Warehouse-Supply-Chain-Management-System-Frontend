"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useCallback, useLayoutEffect, useRef } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { scrollHideThresholdPx, scrollShowThresholdPx } from "../chat-widget.constants";
import type { TChatMessage } from "../chat-widget.types";
import { ChatAvatar } from "../components/ChatAssistantMark";
import {
  ChatAssistantMessage,
  ChatSuggestionChip,
  ChatUserMessage,
} from "../components/ChatMessages";
import { chatSuggestions } from "../services/chat-widget.service";

type TChatConversationProps = {
  messages: TChatMessage[];
  isSending: boolean;
  isLimitReached: boolean;
  onSend: (text: string) => boolean;
  scrollNonce: number;
  scrollBehavior: ScrollBehavior;
  showScrollToBottom: boolean;
  onShowScrollToBottomChange: (show: boolean) => void;
  onRequestScroll: (behavior: ScrollBehavior) => void;
};

// The scrollable message list. It owns the scroll container: the hook asks for a scroll with a
// counter, and this reacts.
export function ChatConversation(props: TChatConversationProps) {
  const {
    messages,
    isSending,
    isLimitReached,
    onSend,
    scrollNonce,
    scrollBehavior,
    showScrollToBottom,
    onShowScrollToBottomChange,
    onRequestScroll,
  } = props;
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Before paint, so a new turn never flashes at the old scroll position.
  useLayoutEffect(() => {
    if (scrollNonce === 0) return;
    const node = scrollRef.current;
    node?.scrollTo({ top: node.scrollHeight, behavior: scrollBehavior });
  }, [scrollNonce, scrollBehavior]);

  // Reveal the button past 160px from the bottom, withdraw it only within 40px.
  const handleScroll = useCallback(() => {
    const node = scrollRef.current;
    if (!node) return;
    const distanceFromBottom = node.scrollHeight - node.scrollTop - node.clientHeight;
    if (distanceFromBottom > scrollShowThresholdPx) onShowScrollToBottomChange(true);
    else if (distanceFromBottom < scrollHideThresholdPx) onShowScrollToBottomChange(false);
  }, [onShowScrollToBottomChange]);

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-full overflow-y-auto overscroll-contain px-6 py-6"
      >
        {messages.length > 0 ? (
          <div className="mx-auto flex w-full max-w-205 flex-col gap-5">
            {messages.map((message) =>
              message.role === "user" ? (
                <ChatUserMessage key={message.id} text={message.text} />
              ) : (
                <ChatAssistantMessage
                  key={message.id}
                  message={message}
                  isSending={isSending}
                  isLimitReached={isLimitReached}
                  onSuggestion={onSend}
                />
              ),
            )}
            <ShowIf condition={isSending}>
              <ChatTypingIndicator />
            </ShowIf>
          </div>
        ) : (
          <ChatEmptyState isSending={isSending} onSend={onSend} />
        )}
      </div>
      <ChatScrollToBottomButton
        isVisible={showScrollToBottom}
        onClick={() => {
          onRequestScroll("smooth");
          onShowScrollToBottomChange(false);
        }}
      />
    </div>
  );
}

const enter = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
};

const easeOut = { duration: 0.3, ease: [0.2, 0, 0, 1] as const };

type TChatEmptyStateProps = {
  isSending: boolean;
  onSend: (text: string) => boolean;
};

// The invitation before the first message: three chunks entering 100ms apart, then the questions.
function ChatEmptyState(props: TChatEmptyStateProps) {
  const { isSending, onSend } = props;

  return (
    <div className="flex h-full flex-col items-center justify-center px-2 py-6 text-center">
      <motion.div
        {...enter}
        transition={{ ...easeOut, delay: 0 }}
        className="relative flex size-28 items-center justify-center"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-primary-soft blur-lg"
        />
        <ChatAvatar size="lg" className="relative" />
      </motion.div>
      <motion.h2
        {...enter}
        transition={{ ...easeOut, delay: 0.1 }}
        className="mt-2 text-display-sm text-ink"
      >
        How can I help?
      </motion.h2>
      <motion.p
        {...enter}
        transition={{ ...easeOut, delay: 0.2 }}
        className="mt-3 max-w-100 text-body-sm text-muted"
      >
        Ask me about stock levels, low-stock items, shops with dues or orders waiting to be
        confirmed.
      </motion.p>
      <motion.ul
        {...enter}
        transition={{ ...easeOut, delay: 0.3 }}
        aria-label="Suggested questions"
        className="mt-5 flex flex-wrap justify-center gap-2"
      >
        {chatSuggestions.map((suggestion) => (
          <li key={suggestion}>
            <ChatSuggestionChip text={suggestion} disabled={isSending} onSelect={onSend} />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

// The assistant's mark blinks in place while a reply is pending; static under reduced motion.
function ChatTypingIndicator() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div role="status" aria-live="polite" className="flex items-center">
      <span className="sr-only">StockFlow is writing an answer</span>
      <motion.span
        aria-hidden="true"
        animate={
          prefersReducedMotion ? { opacity: 0.7 } : { opacity: [1, 0.3, 1], scale: [1, 0.86, 1] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 1.4, ease: "easeInOut", repeat: Infinity }
        }
        className="inline-flex"
      >
        <ChatAvatar />
      </motion.span>
    </div>
  );
}

type TChatScrollToBottomButtonProps = {
  isVisible: boolean;
  onClick: () => void;
};

function ChatScrollToBottomButton(props: TChatScrollToBottomButtonProps) {
  const { isVisible, onClick } = props;

  return (
    <AnimatePresence initial={false}>
      {isVisible ? (
        <motion.button
          key="scroll-to-bottom"
          type="button"
          onClick={onClick}
          aria-label="Scroll to latest message"
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
          whileTap={{ scale: 0.96 }}
          className="absolute bottom-4 left-1/2 z-10 inline-flex size-9 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas shadow-float transition-colors duration-150 ease-out hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none"
        >
          <ArrowDown strokeWidth={2} className="size-4 text-muted" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
