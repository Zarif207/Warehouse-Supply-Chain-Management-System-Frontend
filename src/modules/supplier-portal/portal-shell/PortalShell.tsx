import { type ReactNode, Suspense } from "react";
import { Logo } from "@/components/Logo";
import { PortalCompanyProvider } from "../portal-company";
import { PortalCompanyMenu } from "./PortalCompanyMenu";
import { PortalBottomNav, PortalSideNav } from "./PortalNav";
import { PortalUserMenu } from "./PortalUserMenu";

type TPortalShellProps = {
  children: ReactNode;
};

// The frame of the supplier screens: a sidebar on a wide screen, a top bar and a bottom bar below
// it. A print of the receipt leaves the frame out.
export function PortalShell(props: TPortalShellProps) {
  const { children } = props;

  return (
    <PortalCompanyProvider>
      <div className="flex min-h-svh bg-surface-soft print:block print:bg-canvas">
        <aside className="sticky top-0 hidden h-svh w-68 shrink-0 flex-col gap-4 overflow-y-auto border-r border-hairline bg-canvas px-4 py-5 lg:flex print:hidden">
          <span className="px-2">
            <Logo />
          </span>
          <PortalCompanyMenu />
          {/* The current page is read from the address, so the menu has its own boundary. */}
          <Suspense fallback={null}>
            <PortalSideNav />
          </Suspense>
          <div className="mt-auto">
            <PortalUserMenu />
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-hairline bg-canvas px-4 sm:px-8 lg:hidden print:hidden">
            <PortalCompanyMenu isCompact />
            <PortalUserMenu isCompact />
          </header>
          <main className="flex-1 px-4 py-5 pb-24 sm:px-8 lg:pb-8 print:p-0">{children}</main>
        </div>
        <Suspense fallback={null}>
          <PortalBottomNav />
        </Suspense>
      </div>
    </PortalCompanyProvider>
  );
}
