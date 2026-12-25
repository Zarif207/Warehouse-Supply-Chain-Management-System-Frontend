"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TPutawayLine } from "../putaway.types";
import { createPutaway, findProducts, getPutawayTasks } from "./putaway.service";

function usePutawayKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function usePutawayTasks() {
  const keys = usePutawayKeys();
  return useQuery({
    queryKey: keys.list("putaways"),
    queryFn: ({ signal }) => getPutawayTasks(signal),
  });
}

// The barcode of one product: the putaway list carries only its code.
export function useProductCode(productId: string, sku: string) {
  const keys = usePutawayKeys();
  return useQuery({
    queryKey: keys.custom("products", "code", productId),
    queryFn: async ({ signal }) => {
      const found = await findProducts(sku, signal);
      return found.find((product) => product.id === productId) ?? null;
    },
  });
}

export function useFindProducts() {
  return useMutation({
    mutationFn: (search: string) => findProducts(search),
    meta: { showsErrorInPlace: true },
  });
}

export function useCreatePutaway() {
  const queryClient = useQueryClient();
  const keys = usePutawayKeys();
  return useMutation({
    mutationFn: (lines: TPutawayLine[]) => createPutaway(lines),
    meta: { showsErrorInPlace: true },
    // Moved pieces become available to sell, so stock lists reload as well.
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: keys.root });
    },
  });
}
