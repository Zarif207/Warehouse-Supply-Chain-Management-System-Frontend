import { useQuery } from "@tanstack/react-query";

export const DEMO_PROFILE_KEY = "demo-profile";

// Stands in for one endpoint: its own query and its own delay, so sections load in parallel.
export function useDemoRows<TRow>(name: string, rows: TRow[], delay: number) {
  return useQuery({
    queryKey: [DEMO_PROFILE_KEY, name],
    queryFn: () => new Promise<TRow[]>((resolve) => setTimeout(() => resolve(rows), delay)),
    staleTime: Infinity,
  });
}
