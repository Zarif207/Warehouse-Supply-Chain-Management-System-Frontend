"use client";

import { useQuery } from "@tanstack/react-query";
import { platformKeys } from "../../platform-keys";
import { getHealth } from "./system-health.service";

export function useHealth() {
  return useQuery({
    queryKey: platformKeys.custom("health"),
    queryFn: ({ signal }) => getHealth(signal),
  });
}
