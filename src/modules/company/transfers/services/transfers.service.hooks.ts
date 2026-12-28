"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TReceiveInput, TTransferFormValues } from "../transfers.types";
import {
  createTransfer,
  getTransferDestinations,
  getTransferSuggestions,
  getTransfers,
  receiveTransfer,
  runTransferCommand,
} from "./transfers.service";

function useTransferKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useTransfers() {
  const keys = useTransferKeys();
  return useInfiniteQuery({
    queryKey: keys.list("transfers", {}),
    queryFn: ({ pageParam, signal }) => getTransfers(pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useTransferDestinations() {
  const keys = useTransferKeys();
  return useQuery({
    queryKey: keys.custom("transfers", "destinations"),
    queryFn: ({ signal }) => getTransferDestinations(signal),
  });
}

export function useTransferSuggestions(enabled: boolean) {
  const keys = useTransferKeys();
  return useQuery({
    queryKey: keys.custom("transfers", "suggestions"),
    queryFn: ({ signal }) => getTransferSuggestions(signal),
    enabled,
  });
}

// A transfer moves stock between two warehouses, so inventory and the movement ledger reload too.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = useTransferKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useCreateTransfer() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (values: TTransferFormValues) => createTransfer(values),
    onSuccess: refresh,
  });
}

export function useTransferCommand(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (command: "send" | "cancel") => runTransferCommand(id, command),
    onSettled: refresh,
  });
}

export function useReceiveTransfer(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (input: TReceiveInput) => receiveTransfer(id, input),
    onSettled: refresh,
  });
}
