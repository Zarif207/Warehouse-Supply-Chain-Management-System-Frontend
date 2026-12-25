"use client";

import { Check, Info, TriangleAlert, X } from "lucide-react";
import type { ReactNode } from "react";
import { Toaster as Sonner } from "sonner";
import { cn } from "@/lib/cn";

// One toaster for the whole app, mounted in the root layout. Call `toast` from "sonner" to show one.
// A toast leaves by itself and waits while the pointer is on it, so it has no close button.
export function Toaster() {
  return (
    <Sonner
      position="top-right"
      icons={{
        success: (
          <ToastIcon className="bg-primary text-on-primary">
            <Check />
          </ToastIcon>
        ),
        error: (
          <ToastIcon className="bg-error-soft text-error-strong">
            <X />
          </ToastIcon>
        ),
        warning: (
          <ToastIcon className="bg-warning-soft text-warning">
            <TriangleAlert />
          </ToastIcon>
        ),
        info: (
          <ToastIcon className="bg-surface-strong text-ink">
            <Info />
          </ToastIcon>
        ),
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-md border border-hairline bg-canvas p-4 text-ink shadow-float",
          title: "text-title-sm",
          description: "text-body-sm text-muted",
          error: "border-error-strong",
          actionButton: "ml-auto shrink-0 text-title-sm text-primary-text underline",
        },
      }}
    />
  );
}

function ToastIcon(props: { className: string; children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-6 items-center justify-center rounded-full [&_svg]:size-4",
        props.className,
      )}
    >
      {props.children}
    </span>
  );
}
