"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { platformKeys } from "../../platform-keys";
import type { TPlanChange, TPlatformSettings } from "../plans.types";
import {
  getPlatformPlans,
  getPlatformSettings,
  updatePlatformPlan,
  updatePlatformSettings,
} from "./plans.service";

export function usePlatformPlans() {
  return useQuery({
    queryKey: platformKeys.custom("plans"),
    queryFn: ({ signal }) => getPlatformPlans(signal),
  });
}

export function usePlatformSettings() {
  return useQuery({
    queryKey: platformKeys.custom("settings"),
    queryFn: ({ signal }) => getPlatformSettings(signal),
  });
}

export function useUpdatePlan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; change: TPlanChange }) =>
      updatePlatformPlan(input.id, input.change),
    // The limits window shows the failure itself.
    meta: { showsErrorInPlace: true },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: platformKeys.root }),
  });
}

export function useUpdatePlatformSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (change: Partial<TPlatformSettings>) => updatePlatformSettings(change),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: platformKeys.custom("settings") }),
  });
}
