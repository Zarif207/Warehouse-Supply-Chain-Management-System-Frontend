import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { lookupDemoInvitation } from "@/modules/public/auth/invitation/invitation.demo";
import {
  invitationLookupSchema,
  type TInvitationAccepted,
  type TInvitationLookup,
} from "@/types/session/invitation.types";

// The token travels in the request body, never in a URL, so it stays out of server logs.
export async function lookupInvitation(token: string): Promise<TInvitationLookup> {
  if (env.apiMocks) return lookupDemoInvitation(token);
  const { data } = await apiClient<TInvitationLookup>("/invitations/lookup", {
    method: "POST",
    body: { token },
    schema: invitationLookupSchema,
  });
  return data;
}

export async function acceptInvitation(token: string): Promise<TInvitationAccepted> {
  if (env.apiMocks) return { kind: lookupDemoInvitation(token).kind };
  const { data } = await apiClient<TInvitationAccepted>("/invitations/accept", {
    method: "POST",
    body: { token },
  });
  return data;
}
