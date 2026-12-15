import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { PlatformNav } from "./PlatformNav";
import { PlatformTopbar } from "./PlatformTopbar";

type TPlatformShellProps = {
  children: ReactNode;
};

export function PlatformShell(props: TPlatformShellProps) {
  const { children } = props;

  return (
    <div className="flex min-h-svh bg-canvas">
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-hairline lg:flex">
        <div className="flex h-16 shrink-0 items-center px-6">
          <Logo />
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-6">
          <PlatformNav />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <PlatformTopbar />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
