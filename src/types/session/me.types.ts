import { z } from "zod";
import { moneySchema } from "@/types/api/common";

// Shape of `GET /api/v1/me`. Roles and permissions only shape the menu; the backend authorizes
// every request.
export const backendRoleSchema = z.enum(["OWNER", "MANAGER", "STAFF"]);
export type TBackendRole = z.infer<typeof backendRoleSchema>;

const companyRefSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  // A suspended company shows a blocked workspace.
  status: z.enum(["ACTIVE", "SUSPENDED"]),
});

export const membershipSchema = z.object({
  id: z.string(),
  company: companyRefSchema,
  role: backendRoleSchema,
  permissions: z.object({
    canApprovePo: z.boolean(),
    approvalLimitAmount: moneySchema.nullable(),
    isSalesRep: z.boolean(),
    canAddShops: z.boolean(),
  }),
  warehouses: z.array(z.object({ id: z.string(), name: z.string(), code: z.string() })),
});
export type TMembership = z.infer<typeof membershipSchema>;

export const meSchema = z.object({
  user: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    imageUrl: z.string().nullable(),
    isPlatformAdmin: z.boolean(),
  }),
  memberships: z.array(membershipSchema),
  supplierCompanies: z.array(z.object({ id: z.string(), name: z.string() }).loose()),
  activeCompanyId: z.string().nullable(),
});
export type TMe = z.infer<typeof meSchema>;
