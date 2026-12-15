import type { ReactNode } from "react";

type CompanyWorkspaceLayoutProps = {
  children: ReactNode;
};

export default function CompanyWorkspaceLayout(props: CompanyWorkspaceLayoutProps) {
  const { children } = props;
  return children;
}
