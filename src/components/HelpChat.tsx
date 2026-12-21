"use client";

import { MessageSquare, X } from "lucide-react";
import { useState } from "react";
import { Link } from "@/components/navigation/Link";

const questions = [
  { label: "How do I create a purchase order?", href: "/features#receive" },
  { label: "Which plan fits me?", href: "/pricing" },
  { label: "How do I enter opening stock?", href: "/contact" },
];

export function HelpChat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 text-ink">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with StockFlow"
          className="w-80 max-w-[calc(100vw-2.5rem)] animate-rise overflow-clip rounded-lg bg-canvas shadow-float"
        >
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-canvas">
            <p className="font-bold">StockFlow help</p>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="p-2"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-col items-start gap-2.5 bg-surface-soft p-4">
            <p className="rounded-md rounded-tl-xs border border-hairline bg-canvas px-3 py-2.5 text-body-sm">
              Short answers first. Still stuck? Report the problem and we answer in the app and by
              email.
            </p>
            {questions.map((question) => (
              <Link
                key={question.label}
                href={question.href}
                onClick={() => setOpen(false)}
                className="rounded-full border border-site px-3.5 py-2 text-caption-sm font-semibold text-site-strong"
              >
                {question.label}
              </Link>
            ))}
          </div>
        </div>
      )}
      <button
        type="button"
        aria-label={open ? "Close chat" : "Need help? Open chat"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex size-14 items-center justify-center rounded-full bg-site-amber-deep text-canvas shadow-float"
      >
        <MessageSquare aria-hidden="true" />
      </button>
    </div>
  );
}
