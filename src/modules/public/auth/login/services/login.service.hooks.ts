"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sessionKey } from "@/configs/api_keys";
import { signIn } from "@/modules/public/auth/login/services/login.service";
import { getMe } from "@/modules/shared/session/services/session.service";

// Signs in, then loads the session so the caller can pick the landing page.
export function useSignIn() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { email: string; password: string }) => {
      await signIn(input);
      queryClient.removeQueries({ queryKey: sessionKey });
      return queryClient.fetchQuery({ queryKey: sessionKey, queryFn: () => getMe() });
    },
  });
}
