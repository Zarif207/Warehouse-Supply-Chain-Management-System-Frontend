"use client";

import { AlertTriangle, ArrowUp, Info, Maximize2, Minimize2 } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { cn } from "@/lib/cn";
import { maxChatMessages } from "../chat-widget.constants";

const minHeightPx = 40;
const maxHeightPx = 132; // about four lines
const expandThresholdPx = 88;
const shortDraftChars = 40;
const expandedMinHeightPx = 220;
const expandedMaxViewportRatio = 0.5;

type TChatComposerProps = {
  onSend: (text: string) => boolean;
  isSending: boolean;
  isLimitReached: boolean;
  isNearLimit: boolean;
  remainingMessages: number;
  onNewChat: () => void;
};

// Enter sends, Shift+Enter adds a line. The draft stays in this component so typing does not
// re-render the message list. A long draft offers a button that maximizes the message box.
export function ChatComposer(props: TChatComposerProps) {
  const { onSend, isSending, isLimitReached, isNearLimit, remainingMessages, onNewChat } = props;
  const [draft, setDraft] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const wasSendingRef = useRef(false);

  const isActive = isFocused || draft.length > 0;
  const canSend = draft.trim() !== "" && !isSending && !isLimitReached;
  const isMultiline = canExpand || isExpanded;

  // Grow with the content up to a bounded height, then scroll inside the field.
  useLayoutEffect(() => {
    const node = textareaRef.current;
    if (!node) return;
    node.style.height = "auto";
    const contentHeight = node.scrollHeight;
    const expandedMax = Math.floor(window.innerHeight * expandedMaxViewportRatio);
    const nextHeight = isExpanded
      ? Math.min(Math.max(contentHeight, expandedMinHeightPx), expandedMax)
      : Math.min(Math.max(contentHeight, minHeightPx), maxHeightPx);
    node.style.height = `${nextHeight}px`;
    const isShortDraft = draft.length < shortDraftChars && !draft.includes("\n");
    setCanExpand((wasExpandable) =>
      isShortDraft ? false : wasExpandable || contentHeight > expandThresholdPx,
    );
  }, [draft, isExpanded]);

  // Focus returns to the field once an answer has arrived.
  useEffect(() => {
    if (wasSendingRef.current && !isSending && !isLimitReached) textareaRef.current?.focus();
    wasSendingRef.current = isSending;
  }, [isSending, isLimitReached]);

  function submit() {
    // The draft is cleared only when the message was accepted, so a refused send keeps the text.
    if (onSend(draft)) {
      setDraft("");
      setIsExpanded(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit();
  }

  return (
    <div className="shrink-0 border-t border-hairline-soft px-6 pt-4 pb-5">
      <div className="mx-auto flex w-full max-w-205 flex-col gap-3">
        <ChatLimitBanner
          isNearLimit={isNearLimit}
          isLimitReached={isLimitReached}
          remainingMessages={remainingMessages}
          onNewChat={onNewChat}
        />
        <SmoothResizeWrapper duration={180}>
          <div
            className={cn(
              "flex gap-2 rounded-lg border bg-canvas p-2 transition-colors duration-150 ease-out motion-reduce:transition-none",
              isMultiline ? "flex-col" : "items-end",
              "focus-within:border-ink focus-within:ring-1 focus-within:ring-ink",
              isLimitReached ? "border-hairline-soft opacity-70" : "border-hairline",
            )}
          >
            <textarea
              ref={textareaRef}
              value={draft}
              rows={1}
              disabled={isLimitReached || isSending}
              placeholder={
                isLimitReached ? "Start a new chat to continue" : "Ask about stock, orders or dues"
              }
              aria-label="Message StockFlow assistant"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={cn(
                "min-w-0 resize-none bg-transparent px-3 py-2 text-body-sm text-ink overscroll-contain",
                isMultiline ? "w-full shrink-0" : "flex-1 self-center",
                "placeholder:text-muted-soft focus:outline-none disabled:cursor-not-allowed",
              )}
            />
            <div
              className={cn(
                "flex shrink-0 items-center",
                isMultiline && "w-full justify-end gap-2",
              )}
            >
              <ShowIf condition={isMultiline}>
                <button
                  type="button"
                  onClick={() => setIsExpanded((expanded) => !expanded)}
                  aria-pressed={isExpanded}
                  aria-label={isExpanded ? "Collapse message box" : "Expand message box"}
                  title={isExpanded ? "Collapse message box" : "Expand message box"}
                  className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-muted transition-[color,background-color] duration-150 ease-out hover:bg-surface-soft hover:text-ink focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none motion-reduce:transition-none"
                >
                  {isExpanded ? (
                    <Minimize2 strokeWidth={1.75} className="size-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 strokeWidth={1.75} className="size-4" aria-hidden="true" />
                  )}
                </button>
              </ShowIf>
              <button
                type="button"
                onClick={submit}
                disabled={!canSend}
                aria-label="Send message"
                className={cn(
                  "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,opacity,scale] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none",
                  canSend
                    ? "bg-primary text-on-primary hover:bg-primary-hover active:scale-95 motion-reduce:active:scale-100"
                    : "cursor-not-allowed bg-primary-disabled text-on-primary-disabled",
                  // At rest and empty the button sits back; it arrives at full weight when the field is active.
                  !isActive && !canSend && "scale-90 opacity-60",
                )}
              >
                <ArrowUp strokeWidth={2} className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </SmoothResizeWrapper>
      </div>
    </div>
  );
}

type TChatLimitBannerProps = {
  isNearLimit: boolean;
  isLimitReached: boolean;
  remainingMessages: number;
  onNewChat: () => void;
};

// Hidden until the conversation nears its limit; advisory near it, blocking at it.
function ChatLimitBanner(props: TChatLimitBannerProps) {
  const { isNearLimit, isLimitReached, remainingMessages, onNewChat } = props;
  if (!isNearLimit && !isLimitReached) return null;

  const Icon = isLimitReached ? AlertTriangle : Info;
  const title = isLimitReached
    ? "Message limit reached"
    : `${remainingMessages} ${remainingMessages === 1 ? "message" : "messages"} left in this chat`;
  const body = isLimitReached
    ? `This conversation reached its ${maxChatMessages}-message limit. Start a new chat to continue.`
    : `You're nearing this conversation's ${maxChatMessages}-message limit. Start a new chat to keep going with a fresh context.`;

  return (
    <div
      role="status"
      className={cn(
        "flex items-start gap-3 rounded-lg border p-3.5",
        isLimitReached
          ? "border-error bg-error-soft text-error-strong"
          : "border-hairline bg-warning-soft text-warning",
      )}
    >
      <Icon strokeWidth={2} className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-caption font-semibold">{title}</p>
        <p className="mt-0.5 text-caption-sm">{body}</p>
      </div>
      <ShowIf condition={isLimitReached}>
        <button
          type="button"
          onClick={onNewChat}
          className="shrink-0 cursor-pointer self-center rounded-full border border-current px-3.5 py-2 text-caption-sm font-semibold transition-[opacity,scale] duration-150 ease-out hover:opacity-80 focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-1 focus-visible:outline-none active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
        >
          Start new chat
        </button>
      </ShowIf>
    </div>
  );
}
