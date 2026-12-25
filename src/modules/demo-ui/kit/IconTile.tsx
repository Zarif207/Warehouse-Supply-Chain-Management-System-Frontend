import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const tones = {
  pink: "bg-primary-soft text-primary-text",
  blue: "bg-info-soft text-link",
  green: "bg-success-soft text-success",
  amber: "bg-warning-soft text-warning",
  red: "bg-error-soft text-error-strong",
  grey: "bg-surface-strong text-ink",
};
export type TTileTone = keyof typeof tones;

// A coloured square that makes a row or a number easy to find again.
export function IconTile(props: { icon: LucideIcon; tone: TTileTone; className?: string }) {
  const { icon: Icon, tone, className } = props;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-md",
        tones[tone],
        className,
      )}
    >
      <Icon className="size-6" />
    </span>
  );
}
