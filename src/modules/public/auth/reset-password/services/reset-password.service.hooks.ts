"use client";

import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "@/modules/public/auth/reset-password/services/reset-password.service";

export function useResetPassword() {
  return useMutation({ mutationFn: resetPassword });
}
