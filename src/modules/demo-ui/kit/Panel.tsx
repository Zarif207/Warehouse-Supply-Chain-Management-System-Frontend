import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// The white surface that holds a page's content. Sections inside it are split by a line or by
// space, never by another box.
export function Panel(props: ComponentProps<"section">) {
  const { className, ...rest } = props;
  return (
    <section
      className={cn("flex min-w-0 flex-col gap-6 rounded-md bg-canvas p-5 sm:p-8", className)}
      {...rest}
    />
  );
}
