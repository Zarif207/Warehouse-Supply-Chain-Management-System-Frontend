import { Suspense, type ReactNode } from "react";
import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";
import {
  SessionSkeleton,
  WorkspaceSessionProvider,
} from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { WorkspaceShell } from "@/modules/company/workspace-shell/WorkspaceShell";

type CompanyWorkspaceLayoutProps = {
  children: ReactNode;
};

export default function CompanyWorkspaceLayout(props: CompanyWorkspaceLayoutProps) {
  const { children } = props;
  return (
    <QueryProvider>
      <Suspense fallback={<SessionSkeleton />}>
        <WorkspaceSessionProvider>
          <WorkspaceShell>{children}</WorkspaceShell>
        </WorkspaceSessionProvider>
      </Suspense>
    </QueryProvider>
  );
}
