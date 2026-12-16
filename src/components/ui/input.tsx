import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const fieldStyles =
  "w-full rounded-sm border border-hairline bg-canvas px-3 text-body-md text-ink placeholder:text-muted focus-visible:border-ink focus-visible:ring-1 focus-visible:ring-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-surface-soft disabled:text-muted-soft aria-invalid:border-error aria-invalid:ring-1 aria-invalid:ring-error";

export function Input(props: ComponentProps<"input">) {
  const { className, type = "text", ...rest } = props;
  return <input type={type} className={cn(fieldStyles, "h-14", className)} {...rest} />;
}
