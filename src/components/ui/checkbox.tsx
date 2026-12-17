import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Checkbox(props: ComponentProps<"input">) {
  const { className, ...rest } = props;
  return (
    <input
      type="checkbox"
      className={cn(
        "size-5 shrink-0 rounded-xs accent-primary disabled:cursor-not-allowed",
        className,
      )}
      {...rest}
    />
  );
}
