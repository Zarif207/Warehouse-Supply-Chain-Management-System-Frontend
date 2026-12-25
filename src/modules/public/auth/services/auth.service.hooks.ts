"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reloadMe } from "@/modules/shared/session/services/session.service.hooks";
import {
  requestPasswordReset,
  resetPassword,
  sendVerificationEmail,
  signIn,
  signUp,
} from "./auth.service";

// Every form shows its own message, and a 401 here means wrong details, not an ended session.
const meta = { showsErrorInPlace: true, skipAuthRedirect: true };

export function useSignUp() {
  return useMutation({ mutationFn: signUp, meta });
}

// Signs in, then loads the session so the caller can pick the start page.
export function useSignIn() {
  const queryClient = useQueryClient();
  return useMutation({
    meta,
    mutationFn: async (input: { email: string; password: string; rememberMe: boolean }) => {
      await signIn(input);
      return reloadMe(queryClient);
    },
  });
}

export function useSendVerificationEmail() {
  return useMutation({ mutationFn: sendVerificationEmail, meta });
}

export function useRequestPasswordReset() {
  return useMutation({ mutationFn: requestPasswordReset, meta });
}

export function useResetPassword() {
  return useMutation({ mutationFn: resetPassword, meta });
}
