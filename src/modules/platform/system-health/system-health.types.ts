import { z } from "zod";

export const healthCheckSchema = z.object({
  id: z.string(),
  name: z.string(),
  status: z.enum(["OPERATIONAL", "DEGRADED"]),
  checkedAt: z.string(),
});
export type THealthCheck = z.infer<typeof healthCheckSchema>;
