import type { TCountDraft } from "./receiving.types";

// A count that was put aside. It stays in this browser tab and is never sent until it is saved.
// `scope` names the company and the user, so nobody else is shown it.
const keyOf = (scope: string, orderId: string) => `stockflow:count:${scope}:${orderId}`;

export function readCountDraft(scope: string, orderId: string): TCountDraft | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(keyOf(scope, orderId)) ?? "null");
    return Array.isArray(saved?.parts) ? (saved as TCountDraft) : null;
  } catch {
    return null;
  }
}

export function writeCountDraft(scope: string, orderId: string, draft: TCountDraft) {
  try {
    sessionStorage.setItem(keyOf(scope, orderId), JSON.stringify(draft));
  } catch {
    // Storage is full or blocked: the count still works while this screen is open.
  }
}

export function removeCountDraft(scope: string, orderId: string) {
  try {
    sessionStorage.removeItem(keyOf(scope, orderId));
  } catch {
    // Nothing was stored.
  }
}
