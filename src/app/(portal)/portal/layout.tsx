import type { ReactNode } from "react";
import { PortalShell } from "@/modules/supplier-portal/portal-shell/PortalShell";

type PortalLayoutProps = {
  children: ReactNode;
};

export default function PortalLayout(props: PortalLayoutProps) {
  const { children } = props;
  return <PortalShell>{children}</PortalShell>;
}
