"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sessionKey } from "@/configs/api_keys";
import { createCompany } from "./company.service";

export function useCreateCompany() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCompany,
    meta: { showsErrorInPlace: true },
    // The new membership must be read before the workspace opens.
    onSuccess: () => queryClient.removeQueries({ queryKey: sessionKey }),
  });
}
