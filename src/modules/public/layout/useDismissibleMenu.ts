import { useEffect, type RefObject } from "react";

// Closes an open menu on Escape (focus goes back to its button), on a click outside, and when
// keyboard focus leaves it. `onClose` must be stable, such as a state setter wrapped in useCallback.
export function useDismissibleMenu(
  containerRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  onClose: () => void,
) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      containerRef.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      onClose();
    };
    const closeWhenOutside = (event: Event) => {
      if (!containerRef.current?.contains(event.target as Node)) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", closeWhenOutside);
    document.addEventListener("focusin", closeWhenOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", closeWhenOutside);
      document.removeEventListener("focusin", closeWhenOutside);
    };
  }, [containerRef, isOpen, onClose]);
}
