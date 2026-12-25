import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { fieldStyles } from "@/components/ui/field-styles";

export function Textarea(props: ComponentProps<"textarea">) {
  const { className, ...rest } = props;
  return <textarea className={cn(fieldStyles, "min-h-28 rounded-textarea py-3.5", className)} {...rest} />;
}
