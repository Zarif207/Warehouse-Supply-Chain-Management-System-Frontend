"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  getPacking,
  getPickLines,
  getPickOrder,
  getPickTasks,
  packOrder,
  pickPieces,
  startPicking,
} from "./picking.service";

function usePickingKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function usePickTasks() {
  const keys = usePickingKeys();
  return useQuery({
    queryKey: keys.list("pick-tasks"),
    queryFn: ({ signal }) => getPickTasks(signal),
  });
}

// `null` reads the lines of every order, for the list of orders to pick.
export function usePickLines(salesOrderId: string | null) {
  const keys = usePickingKeys();
  return useQuery({
    queryKey: keys.list("pick-lists", { salesOrderId: salesOrderId ?? undefined }),
    queryFn: ({ signal }) => getPickLines(salesOrderId, signal),
  });
}

export function usePickOrder(salesOrderId: string) {
  const keys = usePickingKeys();
  return useQuery({
    queryKey: keys.custom("sales-orders", salesOrderId, "picking"),
    queryFn: ({ signal }) => getPickOrder(salesOrderId, signal),
  });
}

export function usePacking(salesOrderId: string) {
  const keys = usePickingKeys();
  return useQuery({
    queryKey: keys.custom("sales-orders", salesOrderId, "packing"),
    queryFn: ({ signal }) => getPacking(salesOrderId, signal),
  });
}

export function useStartPicking() {
  const client = useQueryClient();
  const keys = usePickingKeys();
  return useMutation({
    mutationFn: startPicking,
    onSuccess: () => client.invalidateQueries({ queryKey: keys.root }),
  });
}

export function usePick() {
  const client = useQueryClient();
  const keys = usePickingKeys();
  return useMutation({
    mutationFn: pickPieces,
    // A wrong product is said on the screen itself, beside the scan.
    meta: { showsErrorInPlace: true },
    onSuccess: () => client.invalidateQueries({ queryKey: keys.root }),
  });
}

export function usePackOrder() {
  const client = useQueryClient();
  const keys = usePickingKeys();
  return useMutation({
    mutationFn: packOrder,
    meta: { showsErrorInPlace: true },
    onSuccess: () => client.invalidateQueries({ queryKey: keys.root }),
  });
}
