import type { ReactNode } from "react";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { SidebarNavSkeleton } from "@/components/navigation/SidebarNavSkeleton";
import { WorkspaceNav } from "./WorkspaceNav";
import { WorkspaceTopbar } from "./WorkspaceTopbar";
import { placeholderSession } from "./workspace-session";

type TWorkspaceShellProps = {
  children: ReactNode;
};

export function WorkspaceShell(props: TWorkspaceShellProps) {
  const { children } = props;
  const { role, permissions, companies } = placeholderSession;

  return (
    <div className="flex min-h-svh bg-canvas">
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-hairline lg:flex">
        <div className="flex h-16 shrink-0 items-center px-6">
          <Logo />
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-6">
          <Suspense fallback={<SidebarNavSkeleton />}>
            <WorkspaceNav role={role} permissions={permissions} />
          </Suspense>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <WorkspaceTopbar role={role} permissions={permissions} companies={companies} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
