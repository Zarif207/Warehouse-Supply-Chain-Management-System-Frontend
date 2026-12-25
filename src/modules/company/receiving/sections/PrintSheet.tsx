import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

type TPrintSheetProps = {
  // Keep it stable (useCallback): the print dialog opens again when it changes.
  onDone: () => void;
  children: ReactNode;
};

// Prints only its content: it hangs on <body> and everything beside it is left out of the print.
export function PrintSheet(props: TPrintSheetProps) {
  const { onDone, children } = props;

  useEffect(() => {
    window.addEventListener("afterprint", onDone, { once: true });
    const timer = window.setTimeout(() => window.print(), 0);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("afterprint", onDone);
    };
  }, [onDone]);

  return createPortal(
    <div data-print-sheet="" className="hidden bg-canvas p-8 text-ink print:block">
      <style>
        {
          "@media print { body { overflow: visible !important; } body > :not([data-print-sheet]) { display: none !important; } }"
        }
      </style>
      {children}
    </div>,
    document.body,
  );
}
