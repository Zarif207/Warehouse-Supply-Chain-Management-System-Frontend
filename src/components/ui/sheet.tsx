import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export function SheetContent(props: ComponentProps<typeof DialogPrimitive.Content>) {
  const { className, children, ...rest } = props;
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-scrim/50" />
      <DialogPrimitive.Content
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-full max-w-xs flex-col overflow-y-auto bg-canvas text-ink shadow-float",
          className,
        )}
        {...rest}
      >
        {children}
        <DialogPrimitive.Close
          aria-label="Close menu"
          className="absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-full bg-surface-strong text-ink hover:bg-hairline-soft"
        >
          <X className="size-4" aria-hidden="true" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function SheetTitle(props: ComponentProps<typeof DialogPrimitive.Title>) {
  const { className, ...rest } = props;
  return <DialogPrimitive.Title className={cn("text-title-md", className)} {...rest} />;
}

export function SheetDescription(props: ComponentProps<typeof DialogPrimitive.Description>) {
  const { className, ...rest } = props;
  return <DialogPrimitive.Description className={cn("sr-only", className)} {...rest} />;
}
