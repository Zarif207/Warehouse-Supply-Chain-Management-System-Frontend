import {
  Ban,
  Check,
  CircleDashed,
  CircleDot,
  Clock,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TStatusTone = "neutral" | "stopped" | "progress" | "done" | "waiting" | "problem";

// Icon and words carry the meaning, the colour of the pill repeats it.
const tones: Record<TStatusTone, { icon: LucideIcon; iconColor: string; pill: string }> = {
  neutral: { icon: CircleDashed, iconColor: "text-muted", pill: "bg-surface-strong" },
  stopped: { icon: Ban, iconColor: "text-muted", pill: "bg-surface-strong" },
  progress: { icon: CircleDot, iconColor: "text-link", pill: "bg-info-soft text-link" },
  done: { icon: Check, iconColor: "text-success", pill: "bg-success-soft text-success" },
  waiting: { icon: Clock, iconColor: "text-warning", pill: "bg-warning-soft text-warning" },
  problem: {
    icon: TriangleAlert,
    iconColor: "text-error-strong",
    pill: "bg-error-soft text-error-strong",
  },
};

type TStatusProps = {
  tone: TStatusTone;
  // In a table column the pill hangs out to the left, so all icons stay on one line.
  isInColumn?: boolean;
  children: ReactNode;
};

export function Status(props: TStatusProps) {
  const { tone, isInColumn = false, children } = props;
  const { icon: Icon, iconColor, pill } = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1.5 text-body-sm whitespace-nowrap",
        "rounded-full px-2.5 py-1 font-medium",
        isInColumn && "-ml-2.5",
        pill,
      )}
    >
      <Icon className={cn("size-4 shrink-0", iconColor)} aria-hidden="true" />
      {children}
    </span>
  );
}
