import type { ReactNode } from "react";
import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";
import { WorkspaceShell } from "@/modules/company/workspace-shell/WorkspaceShell";

type CompanyWorkspaceLayoutProps = {
  children: ReactNode;
};

export default function CompanyWorkspaceLayout(props: CompanyWorkspaceLayoutProps) {
  const { children } = props;
  return (
    <QueryProvider>
      <WorkspaceShell>{children}</WorkspaceShell>
    </QueryProvider>
  );
}
