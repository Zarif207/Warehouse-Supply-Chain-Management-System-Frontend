import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Skeleton(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-sm bg-surface-strong", className)}
      {...rest}
    />
  );
}
