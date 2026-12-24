"use client";

import { useMutation } from "@tanstack/react-query";
import { requestPasswordReset } from "@/modules/public/auth/forgot-password/services/forgot-password.service";

export function useRequestPasswordReset() {
  return useMutation({ mutationFn: requestPasswordReset });
}
