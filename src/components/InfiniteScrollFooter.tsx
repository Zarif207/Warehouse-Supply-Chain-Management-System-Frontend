"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

type TInfiniteScrollFooterProps = {
  shown: number;
  total: number;
  onLoadMore: () => void;
};

// Sits under a list. Loads the next page when it scrolls into view; the button is the fallback
// for keyboard users and for browsers without scroll observation.
export function InfiniteScrollFooter(props: TInfiniteScrollFooterProps) {
  const { shown, total, onLoadMore } = props;
  const sentinelRef = useRef<HTMLDivElement>(null);
  const hasMore = shown < total;

  // Observing again after every page makes a short list keep loading until it fills the screen.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!hasMore || !sentinel) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) onLoadMore();
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, shown, onLoadMore]);

  if (!hasMore) return null;

  return (
    <div
      ref={sentinelRef}
      className="flex items-center justify-between gap-3 border-t border-hairline px-4 py-3"
    >
      <span className="text-body-sm text-muted">
        Showing {shown} of {total}
      </span>
      <Button variant="secondary" size="sm" onClick={onLoadMore}>
        Show more
      </Button>
    </div>
  );
}
