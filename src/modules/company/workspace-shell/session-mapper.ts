import type { TBackendRole, TMe, TMembership } from "@/types/session/me.types";
import type { TWorkspaceRole } from "./workspace-nav";

export type TWorkspaceCompany = {
  id: string;
  slug: string;
  name: string;
};

export type TWorkspaceSession = {
  me: TMe;
  userName: string;
  role: TWorkspaceRole;
  companies: TWorkspaceCompany[];
  activeCompany: TWorkspaceCompany;
  membership: TMembership;
};

export const roleMap: Record<TBackendRole, TWorkspaceRole> = {
  OWNER: "owner",
  MANAGER: "manager",
  STAFF: "staff",
};

export function toWorkspaceCompany(membership: TMembership): TWorkspaceCompany {
  const { id, slug, name } = membership.company;
  return { id, slug, name };
}

export function buildWorkspaceSession(me: TMe, membership: TMembership): TWorkspaceSession {
  return {
    me,
    userName: me.user.name,
    role: roleMap[membership.role],
    companies: me.memberships.map(toWorkspaceCompany),
    activeCompany: toWorkspaceCompany(membership),
    membership,
  };
}
