import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Grey: not started or ended. Amber: waits for somebody. Blue: under way. Green: done.
// Red: failed or late. Pink: on the road right now.
export type TStatusTone = "neutral" | "waiting" | "progress" | "done" | "problem" | "moving";

const tones: Record<TStatusTone, string> = {
  neutral: "bg-surface-strong text-body",
  waiting: "bg-warning-soft text-warning",
  progress: "bg-info-soft text-info",
  done: "bg-success-soft text-success",
  problem: "bg-error-soft text-error-strong",
  moving: "bg-primary-soft text-primary-text",
};

type TStatusPillProps = {
  tone: TStatusTone;
  children: ReactNode;
  className?: string;
};

// A dot and one or two words; the colour is never the only sign (UI-05).
export function StatusPill(props: TStatusPillProps) {
  const { tone, children, className } = props;
  return (
    <span
      className={cn(
        "inline-flex h-6.5 w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 text-micro font-semibold whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}
