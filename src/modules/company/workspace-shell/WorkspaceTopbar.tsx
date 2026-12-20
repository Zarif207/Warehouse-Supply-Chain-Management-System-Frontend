import { LogOut, Search } from "lucide-react";
import { Suspense } from "react";
import { MobileNavSheet } from "@/components/navigation/MobileNavSheet";
import { SidebarNavSkeleton } from "@/components/navigation/SidebarNavSkeleton";
import { CompanySwitcher, CompanySwitcherSkeleton } from "./CompanySwitcher";
import { WorkspaceNav } from "./WorkspaceNav";
import type { TStaffPermission, TWorkspaceRole } from "./workspace-nav";
import { Button } from "@/components/ui/button";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";
import type { TWorkspaceCompany } from "./session-mapper";
import { getInitials, roleLabels } from "./workspace-labels";
import { WorkspaceTopbarLinks } from "./WorkspaceTopbarLinks";

type TWorkspaceTopbarProps = {
  userName: string;
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
  companies: TWorkspaceCompany[];
};

// Layout follows docs/design Topbar. The Help button joins when the help center is built.
export function WorkspaceTopbar(props: TWorkspaceTopbarProps) {
  const { userName, role, permissions, companies } = props;
  const signOut = useSignOut();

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

      <label className="hidden h-10 max-w-md flex-1 items-center gap-2 rounded-sm border border-hairline bg-surface-soft px-3 text-muted md:flex">
        <Search className="size-4 shrink-0" aria-hidden="true" />
        <input
          type="search"
          aria-label="Search products, orders, suppliers"
          placeholder="Search products, orders, suppliers…"
          className="min-w-0 flex-1 bg-transparent text-body-sm text-ink outline-none placeholder:text-muted"
        />
      </label>

      <div className="ml-auto flex items-center gap-2">
        <Suspense fallback={null}>
          <WorkspaceTopbarLinks role={role} />
        </Suspense>
        <div className="flex items-center gap-3 pl-2">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-caption-sm text-canvas"
            aria-hidden="true"
          >
            {getInitials(userName)}
          </span>
          <span className="hidden flex-col leading-tight md:flex">
            <span className="text-title-sm">{userName}</span>
            <span className="text-caption-sm text-muted">{roleLabels[role]}</span>
          </span>
        </div>
        <Button
          variant="icon"
          size="icon"
          aria-label="Sign out"
          disabled={signOut.isPending}
          onClick={() => signOut.mutate()}
        >
          <LogOut aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
}
