"use client";

import { createContext, use } from "react";
import type { TMultipageModalControls } from "../types";

export const MultipageModalContext = createContext<TMultipageModalControls | null>(null);

// Call it in anything rendered inside <MultipageModal>: a trigger button, a page or a form hook.
export function useMultipageModalSelector() {
  const controls = use(MultipageModalContext);
  if (controls === null) {
    throw new Error("useMultipageModalSelector must be used inside <MultipageModal>.");
  }
  return controls;
}

// The caller names the type it passed to `goTo(pageId, payload)`; undefined when nothing was passed.
export function useMultipageModalPayload<TPayload>(pageId: string): TPayload | undefined {
  return useMultipageModalSelector().getPayload(pageId) as TPayload | undefined;
}
