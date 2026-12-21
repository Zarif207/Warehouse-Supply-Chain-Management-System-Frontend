"use client";

import { useQuery } from "@tanstack/react-query";
import { platformKeys } from "../../platform-keys";
import { getPlatformDashboard } from "./platform-dashboard.service";

export function usePlatformDashboard() {
  return useQuery({
    queryKey: platformKeys.custom("dashboard"),
    queryFn: ({ signal }) => getPlatformDashboard(signal),
  });
}
