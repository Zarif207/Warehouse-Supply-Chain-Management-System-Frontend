"use client";

import { useParams } from "next/navigation";
import { SidebarNav } from "@/components/navigation/SidebarNav";
import { getVisibleNav, type TStaffPermission, type TWorkspaceRole } from "./workspace-nav";

type TWorkspaceNavProps = {
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
};

export function WorkspaceNav(props: TWorkspaceNavProps) {
  const { role, permissions } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const base = `/workspace/${companySlug}`;

  const groups = getVisibleNav({ role, permissions }).map((group) => ({
    label: group.label,
    items: group.items.map((item) => ({
      label: item.label,
      href: `${base}/${item.segment}`,
      icon: item.icon,
    })),
  }));

  return <SidebarNav groups={groups} ariaLabel="Workspace" />;
}
