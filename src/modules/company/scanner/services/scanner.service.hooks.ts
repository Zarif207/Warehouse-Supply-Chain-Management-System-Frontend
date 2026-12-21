"use client";

import { useMutation } from "@tanstack/react-query";
import type { TScanInput } from "../scanner.types";
import { lookupCode, sendScans } from "./scanner.service";

// A scan is a one-off question, not a list to cache, so the lookup is a mutation.
export function useLookupCode() {
  return useMutation({ mutationFn: (code: string) => lookupCode(code) });
}

export function useSendScans() {
  return useMutation({ mutationFn: (scans: TScanInput[]) => sendScans(scans) });
}
