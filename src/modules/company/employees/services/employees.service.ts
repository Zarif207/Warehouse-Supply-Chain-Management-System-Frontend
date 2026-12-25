import { z } from "zod";
import { apiClient } from "@/lib/apiClient";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  invitedMemberSchema,
  memberSchema,
  type TInvitedMember,
  type TInviteValues,
  type TMember,
  type TMemberFilters,
} from "../employees.types";

const PAGE_SIZE = 20;

export async function getMembers(
  filters: TMemberFilters,
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TMember[], TOffsetMeta>> {
  const { q, role, status } = filters;
  return apiClient<TMember[], TOffsetMeta>("/members", {
    query: {
      page,
      limit: PAGE_SIZE,
      search: q || undefined,
      role: role === "all" ? undefined : role,
      status: status === "all" ? undefined : status,
    },
    signal,
    schema: z.array(memberSchema),
  });
}

export async function inviteMember(values: TInviteValues): Promise<TInvitedMember> {
  const approves = values.role === "MANAGER" && values.canApprovePo;
  return (
    await apiClient("/members/invitations", {
      method: "POST",
      body: {
        ...values,
        canApprovePo: approves,
        approvalLimitAmount: approves ? values.approvalLimitAmount : null,
      },
      schema: invitedMemberSchema,
    })
  ).data;
}

// A new link for a person who has not joined; the old one stops working.
export async function resendInvitation(invitationId: string): Promise<TInvitedMember> {
  return (
    await apiClient(`/members/invitations/${invitationId}/resend`, {
      method: "POST",
      schema: invitedMemberSchema,
    })
  ).data;
}
