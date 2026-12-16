import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TStatusTone = "success" | "warning" | "error" | "info" | "neutral";

type TStatusChipProps = {
  tone: TStatusTone;
  children: ReactNode;
};

// Design classes: ok, warn, bad, info, neu.
const TONE_CLASSES: Record<TStatusTone, string> = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  error: "bg-error-soft text-error-strong",
  info: "bg-info-soft text-info",
  neutral: "bg-surface-strong text-body",
};

// Each module maps its own statuses to a tone; this file knows nothing about orders or payments.
export function StatusChip(props: TStatusChipProps) {
  const { tone, children } = props;

  return (
    <span
      className={cn(
        "inline-block rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        TONE_CLASSES[tone],
      )}
    >
      {children}
    </span>
  );
}
