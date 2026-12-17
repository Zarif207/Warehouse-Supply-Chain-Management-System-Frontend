import type { TStaffPermission, TWorkspaceRole } from "./workspace-nav";

export type TWorkspaceCompany = {
  slug: string;
  name: string;
};

export type TPlanUsage = {
  planName: string;
  warehousesUsed: number;
  warehousesLimit: number;
  usersUsed: number;
  usersLimit: number;
};

// TEMPORARY: authentication is not built yet, so the shell reads this fixed session.
// Replace it with the authenticated session (user, role, permissions, companies, plan usage) when
// login lands. The URL slug never decides access; see .ai/rules/multi-tenancy.md.
export const placeholderSession: {
  userName: string;
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
  companies: TWorkspaceCompany[];
  planUsage: TPlanUsage;
} = {
  userName: "Demo User",
  role: "owner",
  permissions: [],
  companies: [{ slug: "demo-company", name: "Demo Company" }],
  planUsage: {
    planName: "Business",
    warehousesUsed: 2,
    warehousesLimit: 5,
    usersUsed: 9,
    usersLimit: 30,
  },
};

export const roleLabels: Record<TWorkspaceRole, string> = {
  owner: "Owner",
  manager: "Warehouse manager",
  staff: "Warehouse staff",
};

// Two letters for an avatar: "Demo Company" -> "DC".
export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}
