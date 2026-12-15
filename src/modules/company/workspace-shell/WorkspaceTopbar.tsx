import { Suspense } from "react";
import { MobileNavSheet } from "@/components/navigation/MobileNavSheet";
import { SidebarNavSkeleton } from "@/components/navigation/SidebarNavSkeleton";
import { Badge } from "@/components/ui/badge";
import { CompanySwitcher, CompanySwitcherSkeleton } from "./CompanySwitcher";
import { WorkspaceNav } from "./WorkspaceNav";
import type { TStaffPermission, TWorkspaceRole } from "./workspace-nav";
import { roleLabels, type TWorkspaceCompany } from "./workspace-session";

type TWorkspaceTopbarProps = {
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
  companies: TWorkspaceCompany[];
};

export function WorkspaceTopbar(props: TWorkspaceTopbarProps) {
  const { role, permissions, companies } = props;

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-hairline bg-canvas px-4 sm:px-6 lg:px-8">
      <MobileNavSheet title="Workspace menu">
        <Suspense fallback={<SidebarNavSkeleton />}>
          <WorkspaceNav role={role} permissions={permissions} />
        </Suspense>
      </MobileNavSheet>
      <Suspense fallback={<CompanySwitcherSkeleton />}>
        <CompanySwitcher companies={companies} />
      </Suspense>
      <div className="ml-auto">
        <Badge variant="outline">{roleLabels[role]}</Badge>
      </div>
    </header>
  );
}
