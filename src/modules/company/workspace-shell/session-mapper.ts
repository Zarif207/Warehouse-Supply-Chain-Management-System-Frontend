import type { TBackendRole, TMe, TMembership } from "@/types/session/me.types";
import type { TStaffPermission, TWorkspaceRole } from "./workspace-nav";

export type TWorkspaceCompany = {
  id: string;
  slug: string;
  name: string;
};

export type TWorkspaceSession = {
  userName: string;
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
  companies: TWorkspaceCompany[];
  activeCompany: TWorkspaceCompany;
  membership: TMembership;
};

const roleMap: Record<TBackendRole, TWorkspaceRole> = {
  OWNER: "owner",
  MANAGER: "manager",
  STAFF: "staff",
};

// The one place that turns the backend role and permission flags into the UI role and the menu
// permissions. A sales rep is staff with `isSalesRep`, never a role of its own.
export function mapMembership(membership: TMembership): {
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
} {
  const permissions: TStaffPermission[] = membership.permissions.isSalesRep
    ? ["take-sales-orders"]
    : [];
  return { role: roleMap[membership.role], permissions };
}

export function toWorkspaceCompany(membership: TMembership): TWorkspaceCompany {
  const { id, slug, name } = membership.company;
  return { id, slug, name };
}

export function buildWorkspaceSession(me: TMe, membership: TMembership): TWorkspaceSession {
  return {
    userName: me.user.name,
    ...mapMembership(membership),
    companies: me.memberships.map(toWorkspaceCompany),
    activeCompany: toWorkspaceCompany(membership),
    membership,
  };
}
