"use client";

import { useQuery } from "@tanstack/react-query";
import { getPlans } from "./plans.service";

// Plans belong to the platform, not to a company, so the key has no tenant part.
export function usePlans(enabled = true) {
  return useQuery({
    queryKey: ["plans"],
    queryFn: ({ signal }) => getPlans(signal),
    enabled,
  });
}
