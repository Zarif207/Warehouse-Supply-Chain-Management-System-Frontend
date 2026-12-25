import { useCallback, useMemo, useReducer, useState } from "react";
import type { TMultipageModalControls } from "../types";
import { closedState, multipageModalReducer } from "./multipageModalReducer";

export type TMultipageModalOptions = {
  // Leave out `open` to let the modal keep its own state and open it with `open(pageId)`.
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  initialPageId?: string;
};

export function useMultipageModal(options: TMultipageModalOptions): TMultipageModalControls {
  const { open: openProp, onOpenChange, initialPageId } = options;
  const [state, dispatch] = useReducer(multipageModalReducer, closedState);

  // The parent closed the modal through the `open` prop: forget the old steps before the next open.
  const [previousOpenProp, setPreviousOpenProp] = useState(openProp);
  if (openProp !== previousOpenProp) {
    setPreviousOpenProp(openProp);
    if (openProp === false) dispatch({ type: "CLOSE" });
  }

  const { history, direction, payloads } = state;
  const isOpen = openProp ?? history.length > 0;
  const rootPageId = isOpen ? (initialPageId ?? null) : null;
  const currentPageId = history.at(-1) ?? rootPageId;
  const canGoBack = history.length > 1;

  const open = useCallback(
    (pageId: string, payload?: unknown) => {
      dispatch({ type: "OPEN", pageId, payload });
      onOpenChange?.(true);
    },
    [onOpenChange],
  );

  const goTo = useCallback(
    (pageId: string, payload?: unknown) => dispatch({ type: "GO_TO", pageId, payload, rootPageId }),
    [rootPageId],
  );

  const close = useCallback(() => {
    dispatch({ type: "CLOSE" });
    onOpenChange?.(false);
  }, [onOpenChange]);

  const goBack = useCallback(() => {
    if (canGoBack) {
      dispatch({ type: "GO_BACK" });
      return;
    }
    close();
  }, [canGoBack, close]);

  const getPayload = useCallback((pageId: string) => payloads[pageId], [payloads]);

  return useMemo(
    () => ({
      open,
      goTo,
      goBack,
      close,
      isOpen,
      currentPageId,
      canGoBack,
      direction,
      getPayload,
    }),
    [open, goTo, goBack, close, isOpen, currentPageId, canGoBack, direction, getPayload],
  );
}
