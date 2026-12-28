import type { ReactNode } from "react";

export type TPageDirection = "forward" | "backward" | "idle";

export type TMultipageModalState = {
  history: string[];
  direction: TPageDirection;
  // One slot per page id, filled by `open(id, payload)` or `goTo(id, payload)`.
  payloads: Record<string, unknown>;
};

export type TMultipageModalControls = {
  // Starts a fresh flow on this page.
  open: (pageId: string, payload?: unknown) => void;
  // Adds a page to the history. Never closes the modal.
  goTo: (pageId: string, payload?: unknown) => void;
  // Returns to the previous page, or closes the modal on the first one.
  goBack: () => void;
  // Closes at once. Use it after a save.
  close: () => void;
  // The user wants to leave (X, Escape, outside click, Cancel): asks first when a form has typed
  // values.
  requestClose: () => void;
  keepEditing: () => void;
  isAskingToDiscard: boolean;
  setDirty: (isDirty: boolean) => void;
  isOpen: boolean;
  currentPageId: string | null;
  canGoBack: boolean;
  direction: TPageDirection;
  getPayload: (pageId: string) => unknown;
};

export type TMultipageModalPageProps = {
  id: string;
  // Always needed: it is the visible header and the name screen readers announce.
  title: string;
  size?: "sm" | "md" | "lg" | "xl";
  // One muted line under the title.
  description?: string;
  // For pages that show their own headline and Close button, such as success. The title stays for
  // screen readers.
  hideHeader?: boolean;
  // The work is done: Back, Escape and a click outside never return to the submitted step.
  isFinal?: boolean;
  // For pages whose own footer goes back: the header arrow is left out, Escape still goes back.
  hidesBack?: boolean;
  children: ReactNode;
};
