import { useCallback, useMemo, useReducer, useRef, useState } from "react";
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

  const dirtyRef = useRef(false);
  const [isAskingToDiscard, setAskingToDiscard] = useState(false);
  const setDirty = useCallback((isDirty: boolean) => {
    dirtyRef.current = isDirty;
  }, []);
  const keepEditing = useCallback(() => setAskingToDiscard(false), []);

  const open = useCallback(
    (pageId: string, payload?: unknown) => {
      setAskingToDiscard(false);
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
    setAskingToDiscard(false);
    dispatch({ type: "CLOSE" });
    onOpenChange?.(false);
  }, [onOpenChange]);

  const requestClose = useCallback(() => {
    if (dirtyRef.current) setAskingToDiscard(true);
    else close();
  }, [close]);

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
      requestClose,
      keepEditing,
      isAskingToDiscard,
      setDirty,
      isOpen,
      currentPageId,
      canGoBack,
      direction,
      getPayload,
    }),
    [
      open,
      goTo,
      goBack,
      close,
      requestClose,
      keepEditing,
      isAskingToDiscard,
      setDirty,
      isOpen,
      currentPageId,
      canGoBack,
      direction,
      getPayload,
    ],
  );
}
