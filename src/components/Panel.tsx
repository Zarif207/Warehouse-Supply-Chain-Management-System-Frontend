import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// The white surface every title, filter and field sits on; grey is only the gap between panels
// (docs/design/ui-corrections.md R1).
export function Panel(props: ComponentProps<"section">) {
  const { className, ...rest } = props;
  return (
    <section
      className={cn("min-w-0 rounded-md border border-hairline bg-canvas", className)}
      {...rest}
    />
  );
}

// The page body: centred, at most 1400px wide, one gap between panels.
export function PageBody(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return (
    <div className={cn("mx-auto flex w-full max-w-page flex-col gap-5", className)} {...rest} />
  );
}
