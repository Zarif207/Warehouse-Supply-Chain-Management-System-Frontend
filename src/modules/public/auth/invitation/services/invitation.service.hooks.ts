"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { sessionKey } from "@/configs/api_keys";
import {
  acceptInvitation,
  lookupInvitation,
} from "@/modules/public/auth/invitation/services/invitation.service";
import { getMe } from "@/modules/shared/session/services/session.service";

export function useInvitationLookup(token: string | null) {
  return useQuery({
    queryKey: ["invitation", "lookup", token],
    queryFn: () => lookupInvitation(token as string),
    enabled: token !== null,
    // An expired or unknown invitation will not change by asking again.
    retry: false,
    // This page works signed out, so a 401 must not send the user to /login.
    meta: { skipAuthRedirect: true },
  });
}

// Accepts the invitation, then reloads `/me` so the new membership shows up.
export function useAcceptInvitation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (token: string) => {
      const accepted = await acceptInvitation(token);
      queryClient.removeQueries({ queryKey: sessionKey });
      const me = await queryClient.fetchQuery({ queryKey: sessionKey, queryFn: () => getMe() });
      return { accepted, me };
    },
  });
}
