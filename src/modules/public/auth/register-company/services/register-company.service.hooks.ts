"use client";

import { useMutation } from "@tanstack/react-query";
import { signUp } from "@/modules/public/auth/register-company/services/register-company.service";

export function useSignUp() {
  return useMutation({ mutationFn: signUp });
}
