import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent(props: ComponentProps<typeof DialogPrimitive.Content>) {
  const { className, children, ...rest } = props;
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-scrim/50" />
      <DialogPrimitive.Content
        className={cn(
          "fixed inset-x-4 top-1/2 z-50 mx-auto flex max-h-dvh max-w-lg -translate-y-1/2 flex-col gap-4 overflow-y-auto rounded-md bg-canvas p-6 text-ink shadow-float",
          className,
        )}
        {...rest}
      >
        {children}
        <DialogPrimitive.Close
          aria-label="Close"
          className="absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-full bg-surface-strong text-ink hover:bg-hairline-soft"
        >
          <X className="size-4" aria-hidden="true" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return <div className={cn("flex flex-col gap-1 pr-10", className)} {...rest} />;
}

export function DialogFooter(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return (
    <div
      className={cn("flex flex-col-reverse gap-3 sm:flex-row sm:justify-end", className)}
      {...rest}
    />
  );
}

export function DialogTitle(props: ComponentProps<typeof DialogPrimitive.Title>) {
  const { className, ...rest } = props;
  return <DialogPrimitive.Title className={cn("text-display-sm", className)} {...rest} />;
}

export function DialogDescription(props: ComponentProps<typeof DialogPrimitive.Description>) {
  const { className, ...rest } = props;
  return (
    <DialogPrimitive.Description className={cn("text-body-sm text-muted", className)} {...rest} />
  );
}
