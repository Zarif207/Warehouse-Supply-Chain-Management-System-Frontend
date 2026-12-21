import { z } from "zod";
import { moneySchema } from "@/types/api/common";

export const memberRoles = ["OWNER", "MANAGER", "STAFF"] as const;
export type TMemberRole = (typeof memberRoles)[number];
// The roles the owner can give. The owner role belongs to whoever created the company.
export type TGrantableRole = Exclude<TMemberRole, "OWNER">;

export const memberStatuses = ["ACTIVE", "INVITED", "INACTIVE"] as const;
export type TMemberStatus = (typeof memberStatuses)[number];

export const memberSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.enum(memberRoles),
  status: z.enum(memberStatuses),
  canApprovePo: z.boolean(),
  // Only set when `canApprovePo` is on.
  approvalLimitAmount: moneySchema.nullable(),
  // An SR is a staff member who takes sales orders.
  isSalesRep: z.boolean(),
  // Adding shops is a separate permission from taking orders (F6).
  canAddShops: z.boolean(),
  warehouses: z.array(z.object({ id: z.string(), name: z.string(), code: z.string() })),
  lastActiveAt: z.string().nullable(),
  openTasks: z.number(),
  uncollectedCash: moneySchema,
  // Present while the person has not joined yet.
  invitation: z.object({ id: z.string(), status: z.string(), expiresAt: z.string() }).nullable(),
  createdAt: z.string(),
});
export type TMember = z.infer<typeof memberSchema>;

// What the owner controls for one person.
export type TAccess = {
  role: TGrantableRole;
  warehouseIds: string[];
  canApprovePo: boolean;
  // `null` when the person cannot approve.
  approvalLimitAmount: string | null;
  isSalesRep: boolean;
  canAddShops: boolean;
};

export type TInviteValues = TAccess & { name: string; email: string };

export type TMemberFilters = {
  q: string;
  // "SR" is the staff with `isSalesRep`.
  role: "all" | TGrantableRole | "SR";
  // "current" is active and invited people together.
  status: "current" | "all" | TMemberStatus;
};

export const invitationValidDays = 7;
