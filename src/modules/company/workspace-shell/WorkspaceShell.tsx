"use client";

import { useParams, usePathname } from "next/navigation";
import { Suspense, useState, type ReactNode } from "react";
import { sidePanelVariants } from "@/components/reusable-components/motion/overlayVariants";
import { PanelOverlay } from "@/components/reusable-components/overlays/PanelOverlay";
import { useSetupProgress } from "@/modules/company/onboarding/services/setup-progress.service.hooks";
import { AreaRail } from "./AreaRail";
import { BottomNav } from "./BottomNav";
import { SectionPanel } from "./SectionPanel";
import { WarehouseSelect } from "./WarehouseSelect";
import { WarehouseScopeProvider } from "./warehouse-scope";
import { findActivePage, getAreas, getPhoneItems, type TNavArea } from "./workspace-nav";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

type TWorkspaceShellProps = {
  children: ReactNode;
};

// The frame of screen 1.1. The menu reads the current path, so it sits behind its own Suspense
// boundary and never holds back the page.
export function WorkspaceShell(props: TWorkspaceShellProps) {
  const { children } = props;

  return (
    <WarehouseScopeProvider>
      <div className="flex min-h-svh bg-surface-soft">
        <Suspense fallback={<NavSkeleton />}>
          <Navigation />
        </Suspense>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-hairline bg-canvas px-4 sm:px-8 print:hidden">
            <CompanyName />
            <div className="ml-auto">
              <WarehouseSelect />
            </div>
          </header>
          <main className="flex-1 px-4 py-5 pb-24 sm:px-8 md:pb-8 print:p-0">{children}</main>
        </div>
      </div>
    </WarehouseScopeProvider>
  );
}

// On a phone the company is named in the top bar; on wider screens the panel does it.
function CompanyName() {
  const { activeCompany } = useWorkspaceSession();
  return <p className="min-w-0 truncate text-title-md md:hidden">{activeCompany.name}</p>;
}

function Navigation() {
  const { companySlug } = useParams<{ companySlug: string }>();
  const pathname = usePathname();
  const { role } = useWorkspaceSession();
  const setup = useSetupProgress();
  const [openKey, setOpenKey] = useState<TNavArea["key"] | null>(null);

  const base = `/workspace/${companySlug}`;
  const path = pathname.slice(base.length + 1);
  const areas = getAreas(role, { showSetup: !setup.isFinished });
  const active = findActivePage(areas, path);
  const panelArea = active?.area ?? areas[0] ?? null;
  const openArea = areas.find((area) => area.key === openKey) ?? null;
  const activeSegment = active?.page.segment ?? null;
  // Work done on one record fills a phone screen and keeps its own action at the bottom.
  const isFocusPage = /^(picking|packing|dispatch)\/.+/.test(path);

  return (
    <>
      <AreaRail
        base={base}
        areas={areas}
        activeKey={active?.area.key ?? null}
        onOpenArea={setOpenKey}
      />
      <aside className="sticky top-0 hidden h-svh w-53 shrink-0 border-r border-hairline bg-canvas xl:block print:hidden">
        <SectionPanel base={base} area={panelArea} activeSegment={activeSegment} />
      </aside>
      <PanelOverlay
        isOpen={openArea !== null}
        onClose={() => setOpenKey(null)}
        title={openArea?.label ?? "Pages"}
        variants={sidePanelVariants}
        className="fixed inset-y-0 left-19 z-50 w-60 bg-canvas shadow-float outline-none"
      >
        <SectionPanel
          base={base}
          area={openArea ?? panelArea}
          activeSegment={activeSegment}
          onNavigate={() => setOpenKey(null)}
        />
      </PanelOverlay>
      {isFocusPage ? null : (
        <BottomNav
          base={base}
          items={getPhoneItems(role, areas)}
          areas={areas}
          activeSegment={activeSegment}
        />
      )}
    </>
  );
}

// The rail and panel are there at once; only names are missing while the path is read.
function NavSkeleton() {
  return (
    <>
      <div className="sticky top-0 hidden h-svh w-19 shrink-0 bg-ink md:block" />
      <div className="sticky top-0 hidden h-svh w-53 shrink-0 border-r border-hairline bg-canvas xl:block" />
    </>
  );
}
