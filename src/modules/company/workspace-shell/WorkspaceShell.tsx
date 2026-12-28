"use client";

import { useParams, usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ChatWidget } from "@/modules/company/chat-widget/ChatWidget";
import { WorkspaceAssistant } from "@/modules/company/ai-assistant/AssistantDrawer";
import { HelpDrawer } from "@/modules/company/help/sections/HelpDrawer";
import { useSetupProgress } from "@/modules/company/onboarding/services/setup-progress.service.hooks";
import { BottomNav } from "@/modules/shared/app-shell/BottomNav";
import { Greeting, NewOrderButton } from "./DashboardBar";
import { ChevronsUpDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CompanyList } from "./CompanyList";
import { Sidebar } from "./Sidebar";
import { WarehouseSelect } from "./WarehouseSelect";
import { WarehouseScopeProvider } from "./warehouse-scope";
import { findActivePage, getAreas, getPhoneItems } from "./workspace-nav";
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
      {/* isolate: a page may lay its own ground behind itself, above this grey. */}
      {/* On a wide screen the menu and the page stay together in the middle. */}
      <div className="isolate mx-auto flex min-h-svh w-full max-w-page border-hairline bg-surface-soft xl:border-x">
        <Suspense fallback={<NavSkeleton />}>
          <Navigation />
        </Suspense>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-hairline bg-canvas px-3 sm:gap-3 sm:px-8 print:hidden">
            <CompanyName />
            <Suspense fallback={null}>
              <Greeting />
            </Suspense>
            <div className="ml-auto flex items-center gap-1 sm:gap-3">
              <WarehouseSelect />
              <Suspense fallback={null}>
                <WorkspaceAssistant />
                <HelpDrawer />
              </Suspense>
              <Suspense fallback={null}>
                <NewOrderButton />
              </Suspense>
            </div>
          </header>
          <main className="flex-1 px-4 py-5 pb-24 sm:px-8 lg:pb-8 print:p-0">{children}</main>
        </div>
      </div>
      <ChatWidget />
    </WarehouseScopeProvider>
  );
}

// On a small screen the company is named in the top bar; on a computer the sidebar does it.
function CompanyName() {
  const { activeCompany } = useWorkspaceSession();
  return (
    <Popover>
      <PopoverTrigger className="flex min-w-0 items-center gap-2 text-title-md lg:hidden">
        <span className="truncate">{activeCompany.name}</span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted" aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent align="start" className="max-w-[calc(100vw-2rem)]">
        <CompanyList />
      </PopoverContent>
    </Popover>
  );
}

function Navigation() {
  const { companySlug } = useParams<{ companySlug: string }>();
  const pathname = usePathname();
  const { role, activeCompany } = useWorkspaceSession();
  const setup = useSetupProgress();

  const base = `/workspace/${companySlug}`;
  const path = pathname.slice(base.length + 1);
  const areas = getAreas(role, {
    showSetup: role === "owner" && !setup.isLoading && !setup.isFinished,
  });
  const active = findActivePage(areas, path);
  const activeSegment = active?.page.segment ?? null;
  // Work done on one record fills a phone screen and keeps its own action at the bottom.
  const isFocusPage = /^(picking|packing|dispatch)\/.+/.test(path);

  return (
    <>
      <Sidebar base={base} areas={areas} activeSegment={activeSegment} />
      {isFocusPage ? null : (
        <BottomNav
          base={base}
          items={getPhoneItems(role, areas)}
          areas={areas}
          activeSegment={activeSegment}
          title={activeCompany.name}
          account={<CompanyList />}
        />
      )}
    </>
  );
}

// The sidebar is there at once; only names are missing while the path is read.
function NavSkeleton() {
  return (
    <div className="sticky top-0 hidden h-svh w-63 shrink-0 border-r border-hairline bg-canvas lg:block" />
  );
}
