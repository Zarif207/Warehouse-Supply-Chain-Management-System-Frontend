import type { TStaffPermission, TWorkspaceRole } from "./workspace-nav";

export type TWorkspaceCompany = {
  slug: string;
  name: string;
};

// TEMPORARY: authentication is not built yet, so the shell reads this fixed session.
// Replace it with the authenticated session (role, permissions, companies) when login lands.
// The URL slug never decides access; see .ai/rules/multi-tenancy.md.
export const placeholderSession: {
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
  companies: TWorkspaceCompany[];
} = {
  role: "owner",
  permissions: [],
  companies: [{ slug: "demo-company", name: "Demo Company" }],
};

export const roleLabels: Record<TWorkspaceRole, string> = {
  owner: "Owner",
  manager: "Warehouse manager",
  staff: "Warehouse staff",
};
