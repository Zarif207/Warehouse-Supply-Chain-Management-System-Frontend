import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function FieldError(props: ComponentProps<"p">) {
  const { className, children, ...rest } = props;
  if (!children) return null;
  return (
    <p role="alert" className={cn("text-body-sm text-error-strong", className)} {...rest}>
      {children}
    </p>
  );
}
