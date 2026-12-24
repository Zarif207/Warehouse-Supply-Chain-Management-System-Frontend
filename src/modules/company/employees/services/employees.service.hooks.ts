"use client";

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TAccess, TInviteValues, TMemberFilters } from "../employees.types";
import {
  getMembers,
  inviteMember,
  runInvitationCommand,
  runMemberCommand,
  updateMember,
  type TInvitationCommand,
  type TMemberCommand,
} from "./employees.service";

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
    enabled,
  });
}

// Members change the user count of the plan and the staff pickers elsewhere, so reload them all.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = useMemberKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useInviteMember() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (values: TInviteValues) => inviteMember(values),
    onSuccess: refresh,
  });
}

export function useUpdateMember(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (access: TAccess) => updateMember(id, access),
    onSuccess: refresh,
  });
}

export function useMemberCommand() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (input: { id: string; command: TMemberCommand }) =>
      runMemberCommand(input.id, input.command),
    onSettled: refresh,
  });
}

export function useInvitationCommand() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (input: { invitationId: string; command: TInvitationCommand }) =>
      runInvitationCommand(input.invitationId, input.command),
    onSettled: refresh,
  });
}
