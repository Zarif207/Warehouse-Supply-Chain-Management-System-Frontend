"use client";

import { useMutation, useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { sessionKey } from "@/configs/api_keys";
import { getMe, signOut, switchCompany } from "@/modules/shared/session/services/session.service";

// `skipAuthRedirect`: pages that must work signed out (the invitation page) read the session
// without the global 401 redirect to /login.
export function useMe(options?: { skipAuthRedirect?: boolean }) {
  return useQuery({
    queryKey: sessionKey,
    queryFn: ({ signal }) => getMe(signal),
    staleTime: 60_000,
    meta: options?.skipAuthRedirect ? { skipAuthRedirect: true } : undefined,
  });
}

// Reads `/me` again after signing in or joining, and tells everyone who is watching it. An answer
// that is still on its way was asked before the change, so it is dropped first.
export async function reloadMe(queryClient: QueryClient) {
  await queryClient.cancelQueries({ queryKey: sessionKey });
  return queryClient.fetchQuery({
    queryKey: sessionKey,
    queryFn: () => getMe(),
    staleTime: 0,
  });
}

export function useSwitchCompany() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: switchCompany,
    // Drop every cached business list before the new company is shown, then reload the session.
    onSuccess: async () => {
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== sessionKey[0] });
      await queryClient.invalidateQueries({ queryKey: sessionKey });
    },
  });
}

export function useSignOut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.clear();
      window.location.assign(new URL("/login", window.location.origin).href);
    },
  });
}
