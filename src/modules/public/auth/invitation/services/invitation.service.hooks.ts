"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { signIn } from "@/modules/public/auth/services/auth.service";
import { signOut } from "@/modules/shared/session/services/session.service";
import { reloadMe } from "@/modules/shared/session/services/session.service.hooks";
import { acceptInvitation, lookupInvitation } from "./invitation.service";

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
    meta: { showsErrorInPlace: true },
    mutationFn: async (token: string) => {
      const accepted = await acceptInvitation(token);
      return { accepted, me: await reloadMe(queryClient) };
    },
  });
}

// A supplier with a login signs in and says yes with one button.
export function useSignInAndAccept(token: string, onJoined: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    // A 401 here means wrong details, not an ended session.
    meta: { showsErrorInPlace: true, skipAuthRedirect: true },
    mutationFn: async (input: { email: string; password: string }) => {
      await signIn({ ...input, rememberMe: true });
      await acceptInvitation(token);
      await reloadMe(queryClient);
    },
    onSuccess: onJoined,
  });
}

// Another person is signed in: log out and stay on this page.
export function useLeaveAccount() {
  return useMutation({
    mutationFn: signOut,
    onSuccess: () => window.location.reload(),
  });
}
