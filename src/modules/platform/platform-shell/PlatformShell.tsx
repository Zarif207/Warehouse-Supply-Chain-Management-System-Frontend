import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { MobileNavSheet } from "@/components/navigation/MobileNavSheet";
import { Badge } from "@/components/ui/badge";
import { PlatformTopNav } from "./PlatformTopNav";

type TPlatformShellProps = {
  children: ReactNode;
};

// One top bar with the nav links, as in docs/design SuperAdmin. The platform has no sidebar.
export function PlatformShell(props: TPlatformShellProps) {
  const { children } = props;

  return (
    <div className="flex min-h-svh flex-col bg-surface-soft">
      <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-hairline bg-canvas px-4 sm:px-6 lg:px-8">
        <MobileNavSheet title="Platform menu">
          <PlatformTopNav layout="stacked" />
        </MobileNavSheet>
        <div className="flex items-center gap-3">
          <Logo />
          <Badge variant="primary">Platform admin</Badge>
        </div>
        <div className="ml-6 hidden lg:block">
          <PlatformTopNav />
        </div>
      </header>
      <main className="mx-auto w-full max-w-screen-2xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
