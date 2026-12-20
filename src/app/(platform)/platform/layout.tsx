import type { ReactNode } from "react";
import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";
import { PlatformShell } from "@/modules/platform/platform-shell/PlatformShell";

type PlatformLayoutProps = {
  children: ReactNode;
};

export default function PlatformLayout(props: PlatformLayoutProps) {
  const { children } = props;
  return (
    <QueryProvider>
      <PlatformShell>{children}</PlatformShell>
    </QueryProvider>
  );
}
