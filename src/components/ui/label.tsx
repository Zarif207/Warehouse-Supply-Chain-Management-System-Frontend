import * as LabelPrimitive from "@radix-ui/react-label";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Label(props: ComponentProps<typeof LabelPrimitive.Root>) {
  const { className, ...rest } = props;
  return (
    <LabelPrimitive.Root
      className={cn("text-label text-field-label peer-disabled:cursor-not-allowed", className)}
      {...rest}
    />
  );
}
