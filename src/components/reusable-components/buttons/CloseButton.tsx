import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";

// The ringed close button of modals and drawers. Use it inside a Radix `Close asChild`.
export function CloseButton(props: ComponentProps<typeof BaseButton>) {
  const { className, ...rest } = props;
  return (
    <BaseButton
      variant="icon"
      size="icon"
      aria-label="Close"
      className={cn(
        "size-8 border-2 border-primary bg-canvas text-primary [&_svg]:size-4",
        className,
      )}
      {...rest}
    >
      <X aria-hidden="true" />
    </BaseButton>
  );
}
