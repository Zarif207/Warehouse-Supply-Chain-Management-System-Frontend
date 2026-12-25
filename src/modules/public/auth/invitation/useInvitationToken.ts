"use client";

import { useEffect, useSyncExternalStore } from "react";
import { readPendingInvitation, savePendingInvitation } from "./pending-invitation";

// The invite link carries the token in the URL fragment, which browsers never send to a server. The
// page keeps it and removes it from the address bar and the history straight away.
type TTokenState = { token: string | null; ready: boolean };
const SERVER_STATE: TTokenState = { token: null, ready: false };
let tokenState: TTokenState = SERVER_STATE;
const listeners = new Set<() => void>();

function readTokenFromLink() {
  const fromLink = new URLSearchParams(window.location.hash.slice(1)).get("token");
  if (fromLink) {
    savePendingInvitation(fromLink);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  const token = fromLink ?? readPendingInvitation()?.token ?? null;
  if (tokenState.ready && tokenState.token === token) return;
  tokenState = { token, ready: true };
  listeners.forEach((listener) => listener());
}

function subscribeToken(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useInvitationToken() {
  useEffect(() => {
    readTokenFromLink();
    // A link pasted into an open tab only changes the hash, without a page load.
    window.addEventListener("hashchange", readTokenFromLink);
    return () => window.removeEventListener("hashchange", readTokenFromLink);
  }, []);
  return useSyncExternalStore(
    subscribeToken,
    () => tokenState,
    () => SERVER_STATE,
  );
}
