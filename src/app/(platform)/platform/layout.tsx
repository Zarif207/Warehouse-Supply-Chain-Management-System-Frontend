import type { ReactNode } from "react";
import { SessionGuard } from "@/modules/shared/session/SessionGuard";
import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";
import { PlatformShell } from "@/modules/platform/platform-shell/PlatformShell";

type PlatformLayoutProps = {
  children: ReactNode;
};

export default function PlatformLayout(props: PlatformLayoutProps) {
  const { children } = props;
  return (
    <QueryProvider>
      <SessionGuard area="platform">
        <PlatformShell>{children}</PlatformShell>
      </SessionGuard>
    </QueryProvider>
  );
}
