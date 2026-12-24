import type { ReactNode } from "react";
import { SessionGuard } from "@/modules/shared/session/SessionGuard";
import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";
import { PortalShell } from "@/modules/supplier-portal/portal-shell/PortalShell";

type PortalLayoutProps = {
  children: ReactNode;
};

export default function PortalLayout(props: PortalLayoutProps) {
  const { children } = props;
  return (
    <QueryProvider>
      <SessionGuard area="portal">
        <PortalShell>{children}</PortalShell>
      </SessionGuard>
    </QueryProvider>
  );
}
