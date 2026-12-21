"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys, sessionKey } from "@/configs/api_keys";
import {
  getMe,
  getUnreadCount,
  signOut,
  switchCompany,
} from "@/modules/shared/session/services/session.service";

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

export function useUnreadCount(scope: { companyId: string; role: string }) {
  return useQuery({
    queryKey: createApiKeys(scope).custom("notifications", "unread-count"),
    queryFn: ({ signal }) => getUnreadCount(signal),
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
