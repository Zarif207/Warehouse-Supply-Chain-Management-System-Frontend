"use client";

import { ChevronsUpDown } from "lucide-react";
import { TruckMark } from "@/components/art/TruckMark";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useWaitingCounts } from "@/modules/company/dashboard/services/dashboard.service.hooks";
import { CompanyList } from "./CompanyList";
import { SidebarGroup } from "./SidebarGroup";
import { SidebarLink } from "@/modules/shared/app-shell/SidebarLink";
import { UserMenu } from "./UserMenu";
import type { TNavArea } from "./workspace-nav";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

type TSidebarProps = {
  base: string;
  areas: TNavArea[];
  activeSegment: string | null;
};

// The menu of a computer: the company, every page under its section, and the account.
export function Sidebar(props: TSidebarProps) {
  const { base, areas, activeSegment } = props;
  const { activeCompany } = useWorkspaceSession();
  const counts = useWaitingCounts();
  // How much work waits for this person on a page.
  const waiting: Record<string, number | undefined> = {
    "purchase-orders": counts?.approvals,
    receiving: counts?.arrivals,
    "sales-orders": counts?.confirmations,
  };

  return (
    <aside className="sticky top-0 hidden h-svh w-63 shrink-0 flex-col gap-3 border-r border-hairline bg-canvas px-3.5 py-3 lg:flex print:hidden">
      <Popover>
        <PopoverTrigger className="flex w-full cursor-pointer items-center gap-2.5 rounded-sm p-1 text-left hover:bg-surface-soft">
          <TruckMark first="fill-primary" second="fill-ink" wheel="stroke-ink" className="w-11.5" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-title-md">{activeCompany.name}</span>
            <span className="block text-caption-sm text-muted">StockFlow</span>
          </span>
          <ChevronsUpDown className="size-4 shrink-0 text-muted" aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent align="start">
          <CompanyList />
        </PopoverContent>
      </Popover>

      <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
        {areas.map((area) =>
          area.key === "home" ? (
            area.pages.map((page) => (
              <SidebarLink
                key={page.segment}
                href={`${base}/${page.segment}`}
                label={page.label}
                icon={page.icon}
                isActive={page.segment === activeSegment}
              />
            ))
          ) : (
            <SidebarGroup
              key={area.key}
              base={base}
              area={area}
              activeSegment={activeSegment}
              waiting={waiting}
            />
          ),
        )}
      </nav>

      <UserMenu />
    </aside>
  );
}
