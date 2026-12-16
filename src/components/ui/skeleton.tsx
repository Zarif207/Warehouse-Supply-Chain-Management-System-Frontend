import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// One gray block. Wrap blocks in an aria-busy region; see src/modules/shared/loading/.
export function Skeleton(props: ComponentProps<"div">) {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-sm bg-surface-strong motion-reduce:animate-none",
        className,
      )}
      {...rest}
    />
  );
}
