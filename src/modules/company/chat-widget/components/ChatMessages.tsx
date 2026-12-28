"use client";

import { Check, ChevronDown, ChevronUp, Copy } from "lucide-react";
import { useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { toast } from "sonner";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { cn } from "@/lib/cn";
import type { TChatMessage, TChatTable } from "../chat-widget.types";

const collapsedHeightPx = 140;
const overflowTolerancePx = 4;
const dragThresholdPx = 4;

type TChatUserMessageProps = {
  text: string;
};

// A message the viewer sent: plain text with its line breaks, never rendered as markup. A long one
// is clamped to its first lines with a fade and a Show more / Show less toggle.
export function ChatUserMessage(props: TChatUserMessageProps) {
  const { text } = props;
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useLayoutEffect(() => {
    const node = textRef.current;
    if (!node) return;
    const measure = () =>
      setIsOverflowing(node.offsetHeight > collapsedHeightPx + overflowTolerancePx);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [text]);

  const isClamped = isOverflowing && !isExpanded;
  const toggleLabel = isExpanded ? "Show less" : "Show more";

  return (
    <SmoothResizeWrapper duration={220}>
      <div className="flex justify-end">
        <div
          className={cn(
            "relative max-w-5/6 overflow-hidden rounded-md bg-primary-soft px-4 pt-2.5",
            isOverflowing ? "pb-11" : "pb-2.5",
          )}
        >
          <div className={cn("overflow-hidden", isClamped && "max-h-35")}>
            <p
              ref={textRef}
              className="text-body-sm wrap-break-word whitespace-pre-wrap text-primary-text"
            >
              {text}
            </p>
          </div>
          <ShowIf condition={isClamped}>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-px h-20 bg-linear-to-t from-primary-soft from-10% via-primary-soft/60 to-transparent"
            />
          </ShowIf>
          <ShowIf condition={isOverflowing}>
            <button
              type="button"
              onClick={() => setIsExpanded((expanded) => !expanded)}
              aria-expanded={isExpanded}
              aria-label={toggleLabel}
              title={toggleLabel}
              className="absolute right-2 bottom-2 inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-canvas text-ink transition-[background-color,scale] duration-150 ease-out hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              {isExpanded ? (
                <ChevronUp strokeWidth={1.75} className="size-4" aria-hidden="true" />
              ) : (
                <ChevronDown strokeWidth={1.75} className="size-4" aria-hidden="true" />
              )}
            </button>
          </ShowIf>
        </div>
      </div>
    </SmoothResizeWrapper>
  );
}

type TChatAssistantMessageProps = {
  message: TChatMessage;
  isSending: boolean;
  isLimitReached: boolean;
  onSuggestion: (text: string) => boolean;
};

// One assistant turn, as flat text with no bubble: reply, then the table, the Copy button and the
// follow-up suggestions, in that order.
export function ChatAssistantMessage(props: TChatAssistantMessageProps) {
  const { message, isSending, isLimitReached, onSuggestion } = props;
  const { table, suggestions } = message;

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <p className="w-full pt-0.5 text-body-sm wrap-break-word whitespace-pre-line text-ink">
        {message.text}
      </p>
      <ShowIf condition={table !== undefined}>
        {table ? <ChatAnswerTable table={table} /> : null}
      </ShowIf>
      <ChatCopyButton text={copyText(message)} />
      <ShowIf condition={suggestions.length > 0 && !isLimitReached}>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <ChatSuggestionChip
              key={suggestion}
              text={suggestion}
              disabled={isSending}
              onSelect={onSuggestion}
            />
          ))}
        </div>
      </ShowIf>
    </div>
  );
}

type TChatSuggestionChipProps = {
  text: string;
  disabled: boolean;
  onSelect: (text: string) => boolean;
};

// A quick reply. It goes through the same send as the composer, so every guard applies unchanged.
export function ChatSuggestionChip(props: TChatSuggestionChipProps) {
  const { text, disabled, onSelect } = props;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(text)}
      className="cursor-pointer rounded-full border border-primary bg-primary-soft px-3.5 py-2 text-left text-caption-sm text-primary-text transition-[background-color,scale] duration-150 ease-out hover:bg-primary-disabled focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:outline-none active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary-soft motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      {text}
    </button>
  );
}

// The reply as plain text, with its table as tab-separated rows so it pastes into a spreadsheet.
function copyText(message: TChatMessage) {
  if (!message.table) return message.text;
  const rows = [message.table.columns, ...message.table.rows].map((row) => row.join("\t"));
  return `${message.text}\n\n${rows.join("\n")}`;
}

type TChatCopyButtonProps = {
  text: string;
};

function ChatCopyButton(props: TChatCopyButtonProps) {
  const { text } = props;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard", {
        id: "chat-copy-feedback",
        position: "top-right",
        duration: 2000,
        icon: (
          <span className="inline-flex size-4 items-center justify-center rounded-full bg-primary text-on-primary">
            <Check strokeWidth={3.5} className="size-2.5" aria-hidden="true" />
          </span>
        ),
      });
    } catch {
      // Reported, never falsely confirmed: some browsers block the clipboard without a gesture.
      toast.error("Could not copy to clipboard");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="-ml-2 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-caption-sm font-semibold text-muted transition-[color,background-color,scale] duration-100 ease-out hover:bg-surface-soft hover:text-ink focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:outline-none active:scale-95 active:bg-surface-strong motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      <Copy strokeWidth={1.5} className="size-3.5" aria-hidden="true" />
      Copy
    </button>
  );
}

type TChatAnswerTableProps = {
  table: TChatTable;
};

function ChatAnswerTable(props: TChatAnswerTableProps) {
  const { table } = props;
  // Wide answers (4+ columns) use tighter cells and wrap so the table always fits the panel.
  const cellX = table.columns.length > 3 ? "px-2.5" : "px-4";

  return (
    <TableScroller>
      <table className="w-full border-collapse text-left [&_tr:last-child_td]:border-b-0">
        <caption className="sr-only">{table.caption ?? "Answer"}</caption>
        <thead>
          <tr>
            {table.columns.map((column) => (
              <th
                key={column}
                scope="col"
                className={`border-b border-hairline bg-surface-strong ${cellX} py-3 align-bottom text-micro-label text-muted uppercase`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, index) => (
                <td
                  key={table.columns[index]}
                  className={`border-b border-hairline-soft ${cellX} py-3 align-top text-body-sm wrap-break-word`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </TableScroller>
  );
}

type TTableScrollerProps = {
  children: ReactNode;
};

// A wide table scrolls sideways inside its card, by touch or by dragging with the mouse.
function TableScroller(props: TTableScrollerProps) {
  const { children } = props;
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const startRef = useRef<{ x: number; left: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || event.button !== 0) return;
    const node = scrollRef.current;
    if (!node) return;
    startRef.current = { x: event.clientX, left: node.scrollLeft };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = startRef.current;
    const node = scrollRef.current;
    if (!start || !node) return;
    const delta = event.clientX - start.x;
    if (!isDragging) {
      if (Math.abs(delta) < dragThresholdPx) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    }
    node.scrollLeft = start.left - delta;
  }

  function endDrag() {
    startRef.current = null;
    setIsDragging(false);
  }

  return (
    <div className="my-3 w-full max-w-full overflow-hidden rounded-md border border-hairline bg-canvas shadow-card first:mt-0 last:mb-0">
      <div
        ref={scrollRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          "overflow-x-auto",
          isDragging ? "cursor-grabbing select-none" : "cursor-grab",
        )}
      >
        {children}
      </div>
    </div>
  );
}
