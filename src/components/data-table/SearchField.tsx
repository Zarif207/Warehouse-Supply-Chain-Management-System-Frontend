"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const SEARCH_DELAY_MS = 300;

type TSearchFieldProps = {
  // The committed word, from the URL.
  value: string;
  onSearch: (value: string) => void;
  placeholder: string;
  className?: string;
};

// Typing stays local; the word reaches the URL, and so the request, after a short pause.
export function SearchField(props: TSearchFieldProps) {
  const { value, onSearch, placeholder, className } = props;
  const [draft, setDraft] = useState(value);
  const [committed, setCommitted] = useState(value);
  const timer = useRef<number | undefined>(undefined);

  // The URL changed from outside, for example "Clear filters".
  if (value !== committed) {
    setCommitted(value);
    setDraft(value);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const commit = (next: string) => {
    window.clearTimeout(timer.current);
    setCommitted(next.trim());
    onSearch(next.trim());
  };

  const type = (next: string) => {
    setDraft(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => commit(next), SEARCH_DELAY_MS);
  };

  return (
    <div
      className={cn(
        "flex h-12 items-center gap-3 rounded-full border border-hairline bg-canvas px-4 focus-within:border-ink focus-within:ring-1 focus-within:ring-ink",
        className,
      )}
    >
      <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
      <input
        type="text"
        role="searchbox"
        inputMode="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={draft}
        maxLength={100}
        onChange={(event) => type(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit(draft);
        }}
        className="h-full min-w-0 flex-1 bg-transparent text-body-sm outline-none placeholder:text-muted focus-visible:outline-none"
      />
      {draft ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setDraft("");
            commit("");
          }}
          className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface-strong hover:text-ink"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
