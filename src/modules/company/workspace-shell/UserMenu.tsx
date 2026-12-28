"use client";

import { AccountMenu } from "@/modules/shared/app-shell/AccountMenu";
import { getInitials, roleLabels } from "./workspace-labels";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

export function UserMenu() {
  const { userName, role } = useWorkspaceSession();
  return (
    <AccountMenu name={userName} initials={getInitials(userName)} roleLabel={roleLabels[role]} />
  );
}
