"use client";

import { useMutation } from "@tanstack/react-query";
import {
  resendVerificationEmail,
  verifyEmailToken,
} from "@/modules/public/auth/verify-email/services/verify-email.service";

export function useVerifyEmail() {
  return useMutation({ mutationFn: verifyEmailToken });
}

export function useResendVerificationEmail() {
  return useMutation({ mutationFn: resendVerificationEmail });
}
