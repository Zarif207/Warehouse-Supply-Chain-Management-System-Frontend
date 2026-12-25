import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { DateInput } from "@/components/ui/date-input";
import { fieldStyles } from "@/components/ui/field-styles";

export function Input(props: ComponentProps<"input">) {
  const { className, type = "text", ...rest } = props;
  if (type === "date") return <DateInput className={className} {...rest} />;
  return <input type={type} className={cn(fieldStyles, "h-field", className)} {...rest} />;
}
