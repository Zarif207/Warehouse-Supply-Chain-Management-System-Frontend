import { useSyncExternalStore } from "react";
import type { TQueuedScan } from "./scanner.types";

// Scans wait in local storage so they survive a closed tab. One queue per company, because a phone
// can serve several companies.
const EMPTY: TQueuedScan[] = [];
const listeners = new Set<() => void>();
const snapshots = new Map<string, { raw: string | null; scans: TQueuedScan[] }>();

function storageKey(companyId: string) {
  return `stockflow:scan-queue:${companyId}`;
}

function read(companyId: string): TQueuedScan[] {
  const raw = window.localStorage.getItem(storageKey(companyId));
  const cached = snapshots.get(companyId);
  if (cached && cached.raw === raw) return cached.scans;
  let scans = EMPTY;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) scans = parsed as TQueuedScan[];
  } catch {
    scans = EMPTY;
  }
  snapshots.set(companyId, { raw, scans });
  return scans;
}

function write(companyId: string, scans: TQueuedScan[]) {
  window.localStorage.setItem(storageKey(companyId), JSON.stringify(scans));
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useScanQueue(companyId: string) {
  const scans = useSyncExternalStore(
    subscribe,
    () => read(companyId),
    () => EMPTY,
  );
  return {
    scans,
    add: (scan: TQueuedScan) => write(companyId, [...read(companyId), scan]),
    remove: (clientScanId: string) =>
      write(
        companyId,
        read(companyId).filter((scan) => scan.clientScanId !== clientScanId),
      ),
  };
}

export function readScanQueue(companyId: string) {
  return read(companyId);
}

// For code outside React that has to change the queue, like the send after the phone is online.
export function writeScanQueue(companyId: string, scans: TQueuedScan[]) {
  write(companyId, scans);
}
