import { type ReactNode, Suspense } from "react";
import { Logo } from "@/components/Logo";
import { MobileNavSheet } from "@/components/navigation/MobileNavSheet";
import { Badge } from "@/components/ui/badge";
import { PortalCompanyProvider } from "../portal-company";
import { PortalCompanyPicker } from "./PortalCompanyPicker";
import { PortalTopNav } from "./PortalTopNav";

type TPortalShellProps = {
  children: ReactNode;
};

// One top bar with the nav links. The supplier portal has no sidebar and is not designed yet, so
// it follows the platform layout.
export function PortalShell(props: TPortalShellProps) {
  const { children } = props;

  return (
    <PortalCompanyProvider>
      <div className="flex min-h-svh flex-col bg-surface-soft">
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-hairline bg-canvas px-4 sm:px-6 lg:px-8">
          <MobileNavSheet title="Portal menu">
            <Suspense fallback={null}>
              <PortalTopNav layout="stacked" />
            </Suspense>
          </MobileNavSheet>
          <div className="flex items-center gap-3">
            <Logo />
            <Badge variant="primary">Supplier portal</Badge>
          </div>
          <div className="ml-6 hidden lg:block">
            <Suspense fallback={null}>
              <PortalTopNav />
            </Suspense>
          </div>
          <PortalCompanyPicker />
        </header>
        <main className="mx-auto w-full max-w-screen-2xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </PortalCompanyProvider>
  );
}
