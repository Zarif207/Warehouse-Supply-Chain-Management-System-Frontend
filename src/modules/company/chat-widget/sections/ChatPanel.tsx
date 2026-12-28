"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/cn";

const compactViewportQuery = "(max-width: 639px)";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

// Tracks the `sm` boundary. The panel is a full-viewport sheet below it and a floating card above.
function subscribeToCompactViewport(listener: () => void) {
  const query = window.matchMedia(compactViewportQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

function useIsCompactViewport() {
  return useSyncExternalStore(
    subscribeToCompactViewport,
    () => window.matchMedia(compactViewportQuery).matches,
    () => false,
  );
}

type TChatPanelProps = {
  isOpen: boolean;
  onClose: () => void;
  // Focus returns here when the panel closes.
  launcherRef: RefObject<HTMLButtonElement | null>;
  children: ReactNode;
};

// The assistant's surface. It stays mounted while closed so the conversation and its scroll
// position survive; `inert` takes it out of the tab order and the accessibility tree. The floating
// card and the phone sheet are one element under different classes, so crossing the breakpoint
// never remounts the conversation.
export function ChatPanel(props: TChatPanelProps) {
  const { isOpen, onClose, launcherRef, children } = props;
  const isCompact = useIsCompactViewport();
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(isOpen);

  useEffect(() => {
    if (wasOpenRef.current && !isOpen) launcherRef.current?.focus({ preventScroll: true });
    wasOpenRef.current = isOpen;
  }, [isOpen, launcherRef]);

  // Focus moves into the message field on open, so the viewer can type at once.
  useEffect(() => {
    if (!isOpen) return;
    const frame = requestAnimationFrame(() => {
      const composer = panelRef.current?.querySelector<HTMLTextAreaElement>(
        "textarea:not([disabled])",
      );
      (composer ?? panelRef.current)?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  // Wheel scrolling never leaks to the page behind: a vertical wheel is swallowed unless something
  // inside the panel can still scroll.
  useEffect(() => {
    const root = panelRef.current;
    if (!root) return;

    function canConsume(node: HTMLElement, deltaY: number) {
      const overflowY = getComputedStyle(node).overflowY;
      if (overflowY !== "auto" && overflowY !== "scroll") return false;
      if (node.scrollHeight <= node.clientHeight) return false;
      if (deltaY < 0) return node.scrollTop > 0;
      return node.scrollTop + node.clientHeight < node.scrollHeight - 1;
    }

    function handleWheel(event: WheelEvent) {
      if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
      let node = event.target instanceof HTMLElement ? event.target : null;
      while (node && node !== root) {
        if (canConsume(node, event.deltaY)) return;
        node = node.parentElement;
      }
      event.preventDefault();
    }

    root.addEventListener("wheel", handleWheel, { passive: false });
    return () => root.removeEventListener("wheel", handleWheel);
  }, []);

  // Escape closes the panel.
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // A press anywhere outside closes the panel, except on the launcher (it toggles on its own) and
  // on a toast (dismissing one must not take the conversation with it). `pointerdown`, not
  // `click`, so a text selection dragged past the panel's edge does not close it.
  useEffect(() => {
    if (!isOpen) return;
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if (launcherRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest("[data-sonner-toaster]")) return;
      onClose();
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen, onClose, launcherRef]);

  const focusables = useCallback(() => {
    const root = panelRef.current;
    if (!root) return [];
    return Array.from(root.querySelectorAll<HTMLElement>(focusableSelector)).filter(
      (element) => element.offsetParent !== null || element === document.activeElement,
    );
  }, []);

  // A focus trap only on the phone sheet. The floating card leaves the page behind usable.
  useEffect(() => {
    if (!isOpen || !isCompact) return;
    function handleTab(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panelRef.current?.contains(active))) {
        event.preventDefault();
        last.focus();
        return;
      }
      if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", handleTab);
    return () => document.removeEventListener("keydown", handleTab);
  }, [isOpen, isCompact, focusables]);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal={isCompact && isOpen}
      aria-hidden={!isOpen}
      inert={!isOpen}
      aria-label="StockFlow assistant"
      tabIndex={-1}
      className={cn(
        "fixed z-40 flex origin-bottom-right flex-col overflow-hidden overscroll-contain bg-canvas shadow-float focus-visible:outline-none print:hidden",
        isOpen ? "visible" : "invisible",
        "max-sm:inset-0",
        // Anchored top and bottom, so the panel fills the column between the header and the bubble.
        "sm:inset-x-6 sm:top-24 sm:bottom-24 sm:ml-auto sm:max-w-125 sm:rounded-lg sm:border sm:border-hairline",
      )}
    >
      {children}
    </div>
  );
}
