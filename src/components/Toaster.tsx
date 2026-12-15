"use client";

import { Toaster as Sonner } from "sonner";

// One toaster for the whole app, mounted in the root layout. Call `toast` from "sonner" to show one.
export function Toaster() {
  return (
    <Sonner
      position="top-right"
      closeButton
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-md border border-hairline bg-canvas p-4 text-ink shadow-float",
          title: "text-title-sm",
          description: "text-body-sm text-muted",
          error: "border-error-strong",
          closeButton: "rounded-full border border-hairline bg-canvas text-ink",
        },
      }}
    />
  );
}
