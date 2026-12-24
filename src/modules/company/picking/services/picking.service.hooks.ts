"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  getPacking,
  getPickLines,
  packOrder,
  pickLine,
  reportMissing,
  resolveMissing,
} from "./picking.service";

function usePickingKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function usePickLines(warehouseId: string) {
  const keys = usePickingKeys();
  return useQuery({
    queryKey: keys.list("pick-lists", { warehouseId }),
    queryFn: ({ signal }) => getPickLines(warehouseId, signal),
  });
}

export function usePacking(orderId: string) {
  const keys = usePickingKeys();
  return useQuery({
    queryKey: keys.detail("packing", orderId),
    queryFn: ({ signal }) => getPacking(orderId, signal),
    enabled: !!orderId,
  });
}

// Picking and packing change reservations, stock and order status, so the whole company reloads.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = usePickingKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function usePickLine() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: pickLine, onSettled: refresh });
}

export function useReportMissing() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: reportMissing, onSettled: refresh });
}

export function useResolveMissing() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: resolveMissing, onSettled: refresh });
}

export function usePackOrder() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: packOrder, onSettled: refresh });
}
