"use client";

import { RotateCw } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";

type TAutoLoadMoreProps = {
  hasMore: boolean;
  isLoading: boolean;
  // The last try for a later page failed; the pages already shown stay.
  isFailed: boolean;
  onLoad: () => unknown;
  // Shown at the end while the next page is on its way.
  skeleton: ReactNode;
};

// The next page loads by itself when the end of the list comes near; there is no button to press.
export function AutoLoadMore(props: TAutoLoadMoreProps) {
  const { hasMore, isLoading, isFailed, onLoad, skeleton } = props;
  const endRef = useRef<HTMLDivElement>(null);

  // Observing again after every page makes a short list keep loading until it fills the screen.
  useEffect(() => {
    const end = endRef.current;
    if (!end || !hasMore || isLoading || isFailed) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onLoad();
      },
      { rootMargin: "400px" },
    );
    observer.observe(end);
    return () => observer.disconnect();
  }, [hasMore, isLoading, isFailed, onLoad]);

  if (isFailed) {
    return (
      <div role="alert" className="flex flex-col items-center gap-3 py-4">
        <p className="text-body-sm text-muted">Could not load more.</p>
        <BaseButton variant="secondary" onClick={() => onLoad()}>
          <RotateCw aria-hidden="true" />
          Try again
        </BaseButton>
      </div>
    );
  }
  if (!hasMore) return null;

  return (
    <>
      {isLoading ? skeleton : null}
      <div ref={endRef} className="h-px" />
    </>
  );
}
