import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  memberSchema,
  type TAccess,
  type TInviteValues,
  type TMember,
  type TMemberFilters,
} from "../employees.types";

const PAGE_SIZE = 20;

function matches(member: TMember, filters: TMemberFilters) {
  const { q, role, status } = filters;
  if (
    status === "current"
      ? member.status === "INACTIVE"
      : status !== "all" && member.status !== status
  ) {
    return false;
  }
  if (role === "SR" ? !member.isSalesRep : role !== "all" && member.role !== role) return false;
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return member.name.toLowerCase().includes(needle) || member.email.toLowerCase().includes(needle);
}

// The server filters; the mock does the same so the screen behaves alike. Suppliers never appear
// here: they are not members (F20).
export async function getMembers(
  filters: TMemberFilters,
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TMember[], TOffsetMeta>> {
  if (env.apiMocks) {
    return loadMockRecords<TMember>("members", {
      page,
      limit: PAGE_SIZE,
      filter: (member) => matches(member, filters),
    });
  }
  const { q, role, status } = filters;
  return apiClient<TMember[], TOffsetMeta>("/members", {
    query: {
      page,
      limit: PAGE_SIZE,
      search: q || undefined,
      role: role === "all" || role === "SR" ? (role === "SR" ? "STAFF" : undefined) : role,
      isSalesRep: role === "SR" ? true : undefined,
      status: status === "all" || status === "current" ? undefined : status,
    },
    signal,
    schema: z.array(memberSchema),
  });
}

function toBody(access: TAccess) {
  // A permission belongs to one role: a manager never takes sales orders and staff never approve.
  const isManager = access.role === "MANAGER";
  const approves = isManager && access.canApprovePo;
  return {
    role: access.role,
    warehouseIds: access.warehouseIds,
    canApprovePo: approves,
    approvalLimitAmount: approves ? access.approvalLimitAmount : null,
    isSalesRep: !isManager && access.isSalesRep,
    canAddShops: !isManager && access.canAddShops,
  };
}

export async function inviteMember(values: TInviteValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("members.invite");
    return;
  }
  await apiClient("/members/invitations", {
    method: "POST",
    body: { name: values.name, email: values.email, ...toBody(values) },
  });
}

export async function updateMember(id: string, access: TAccess): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("members.update");
    return;
  }
  await apiClient(`/members/${id}`, { method: "PATCH", body: toBody(access) });
}

export type TMemberCommand = "deactivate" | "reactivate";

export async function runMemberCommand(id: string, command: TMemberCommand): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(`members.${command}`);
    return;
  }
  await apiClient(`/members/${id}/${command}`, { method: "POST" });
}

export type TInvitationCommand = "resend" | "cancel";

export async function runInvitationCommand(
  invitationId: string,
  command: TInvitationCommand,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(`members.invitation-${command}`);
    return;
  }
  await apiClient(`/members/invitations/${invitationId}/${command}`, { method: "POST" });
}
