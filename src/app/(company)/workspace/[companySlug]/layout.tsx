import type { ReactNode } from "react";
import { WorkspaceShell } from "@/modules/company/workspace-shell/WorkspaceShell";

type CompanyWorkspaceLayoutProps = {
  children: ReactNode;
};

export default function CompanyWorkspaceLayout(props: CompanyWorkspaceLayoutProps) {
  const { children } = props;
  return <WorkspaceShell>{children}</WorkspaceShell>;
}
