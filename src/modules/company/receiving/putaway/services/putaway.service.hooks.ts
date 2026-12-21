"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TPutawayLine } from "../putaway.types";
import { createPutaway, getPutawayTasks } from "./putaway.service";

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

export function useCreatePutaway() {
  const queryClient = useQueryClient();
  const keys = usePutawayKeys();
  return useMutation({
    mutationFn: (lines: TPutawayLine[]) => createPutaway(lines),
    // Moved pieces become available to sell, so stock lists reload as well.
    onSettled: () => queryClient.invalidateQueries({ queryKey: keys.root }),
  });
}
