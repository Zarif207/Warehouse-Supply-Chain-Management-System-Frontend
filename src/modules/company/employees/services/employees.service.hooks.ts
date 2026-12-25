"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TInviteValues, TMemberFilters } from "../employees.types";
import { getMembers, inviteMember, resendInvitation } from "./employees.service";

function useMemberKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useMembers(filters: TMemberFilters, enabled = true) {
  const keys = useMemberKeys();
  return useInfiniteQuery({
    queryKey: keys.list("members", filters),
    queryFn: ({ pageParam, signal }) => getMembers(filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
    // The list stays while a new word is searched.
    placeholderData: keepPreviousData,
    enabled,
  });
}

// Members change the staff pickers and the setup list elsewhere, so reload them all.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = useMemberKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useInviteMember() {
  const refresh = useRefresh();
  return useMutation({
    meta: { showsErrorInPlace: true },
    mutationFn: (values: TInviteValues) => inviteMember(values),
    onSuccess: () => {
      void refresh();
    },
  });
}

export function useResendInvitation() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (invitationId: string) => resendInvitation(invitationId),
    // Also after a 409: the person has joined meanwhile.
    onSettled: () => {
      void refresh();
    },
  });
}
