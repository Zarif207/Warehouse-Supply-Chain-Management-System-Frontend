import { useRef } from "react";

// Our overlays open from any button, not from a Radix trigger, so Radix cannot give the focus back.
// Spread this on the Radix Content.
export function useReturnFocus() {
  const openerRef = useRef<Element | null>(null);
  return {
    onOpenAutoFocus: () => {
      openerRef.current = document.activeElement;
    },
    onCloseAutoFocus: (event: Event) => {
      event.preventDefault();
      if (openerRef.current instanceof HTMLElement) openerRef.current.focus();
    },
  };
}
