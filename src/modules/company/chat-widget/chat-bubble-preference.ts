"use client";

import { useCallback, useSyncExternalStore } from "react";

const storageKey = "chat-bubble-hidden";
const hiddenValue = "1";

const listeners = new Set<() => void>();

// Memory is the source of truth, seeded once from storage: the snapshot must not read storage on
// every render, and a browser that refuses storage still keeps the choice for this session.
let memory: boolean | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// The bubble is shown until the user turns it off.
function readIsShown() {
  if (memory !== null) return memory;
  try {
    memory = localStorage.getItem(storageKey) !== hiddenValue;
  } catch {
    memory = true;
  }
  return memory;
}

function writeIsShown(isShown: boolean) {
  memory = isShown;
  try {
    if (isShown) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, hiddenValue);
  } catch {
    // Storage denied: the choice holds for this session only.
  }
  for (const listener of listeners) listener();
}

// The server answers "hidden", so the bubble arrives a beat after hydration instead of flashing in
// for people who turned it off.
function readServerSnapshot() {
  return false;
}

// The Settings switch and the widget share this one store, so a change shows in the same frame.
export function useChatBubble() {
  const isShown = useSyncExternalStore(subscribe, readIsShown, readServerSnapshot);
  const setShown = useCallback((next: boolean) => writeIsShown(next), []);
  return { isShown, setShown };
}
