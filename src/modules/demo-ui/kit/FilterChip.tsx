import { Check } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type TFilterChipProps = ComponentProps<"button"> & { isOn: boolean };

// A filter that is on or off. It shows a tick and heavier text, not the pink of a main action.
export function FilterChip(props: TFilterChipProps) {
  const { isOn, className, children, ...rest } = props;
  return (
    <button
      type="button"
      aria-pressed={isOn}
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-caption whitespace-nowrap transition-colors",
        isOn
          ? "border-ink bg-surface-strong pl-3 font-semibold"
          : "border-hairline text-muted hover:border-ink hover:text-ink",
        className,
      )}
      {...rest}
    >
      {isOn ? <Check className="size-4" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
