import { z } from "zod";

export type TActivityEntry = {
  id: string;
  // Bangladesh time without a zone, such as "2026-12-19T10:42".
  at: string;
  personName: string;
  // Role at the time of the change, such as "Manager" or "Staff · SR".
  personRole: string;
  action: string;
  detail: string;
  // Empty means the change belongs to the whole company, such as a permission.
  warehouseName: string;
  category?: string;
  href?: string;
};

export type TActivityDay = "today" | "yesterday" | "week";

export type TActivityFilters = {
  search: string;
  warehouse: string;
  person: string;
  category?: string;
  day: TActivityDay;
};

// A row of `GET /activities`.
export const activityRecordSchema = z.object({
  id: z.string(),
  // Null on what the system did by itself.
  actor: z.object({ name: z.string() }).nullable(),
  actorRoleLabel: z.string(),
  warehouse: z.object({ id: z.string(), name: z.string() }).nullable(),
  entityType: z.string(),
  entity: z.object({ id: z.string() }).optional(),
  entityId: z.string().optional(),
  summary: z.string(),
  createdAt: z.string(),
});
export type TActivityRecord = z.infer<typeof activityRecordSchema>;
