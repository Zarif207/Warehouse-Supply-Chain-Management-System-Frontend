import type { ReactNode } from "react";
import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";
import { PortalShell } from "@/modules/supplier-portal/portal-shell/PortalShell";

type PortalLayoutProps = {
  children: ReactNode;
};

export default function PortalLayout(props: PortalLayoutProps) {
  const { children } = props;
  return (
    <QueryProvider>
      <PortalShell>{children}</PortalShell>
    </QueryProvider>
  );
}
