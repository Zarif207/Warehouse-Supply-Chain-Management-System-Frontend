"use client";

import { ChevronsUpDown, Warehouse } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { CompanyList } from "./CompanyList";
import { useWarehouseScope } from "./warehouse-scope";
import type { TNavArea } from "./workspace-nav";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

type TSectionPanelProps = {
  base: string;
  area: TNavArea | null;
  activeSegment: string | null;
  // Closes the overlay on a tablet once a link is followed.
  onNavigate?: () => void;
};

// The white panel beside the rail: company menu, pages of the area, warehouses.
export function SectionPanel(props: TSectionPanelProps) {
  const { base, area, activeSegment, onNavigate } = props;
  const { activeCompany, role } = useWorkspaceSession();
  const { warehouses, isLoading } = useWarehouseScope();

  return (
    <div className="flex h-full flex-col overflow-y-auto px-3 py-5">
      <Popover>
        <PopoverTrigger className="mb-3 flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-sm px-2.5 text-left text-title-md hover:bg-surface-soft">
          <span className="truncate">{activeCompany.name}</span>
          <ChevronsUpDown className="size-4 shrink-0 text-muted" aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent align="start">
          <CompanyList />
        </PopoverContent>
      </Popover>

      <nav aria-label={area?.label ?? "Pages"} className="flex flex-col gap-0.5">
        {area?.pages.map((page) => {
          const Icon = page.icon;
          const isActive = page.segment === activeSegment;
          return (
            <Link
              key={page.segment}
              href={`${base}/${page.segment}`}
              prefetch
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(itemStyles, isActive ? "bg-ink text-canvas" : "hover:bg-surface-soft")}
            >
              <Icon className="size-4.5 shrink-0" aria-hidden="true" />
              {page.label}
            </Link>
          );
        })}
      </nav>

      {role !== "staff" && (isLoading || warehouses.length > 0) ? (
        <div className="flex flex-col gap-0.5 pt-5">
          <p className="px-2.5 pb-1.5 text-micro text-muted">Warehouses</p>
          {isLoading ? <Skeleton className="mx-2.5 h-5" /> : null}
          {warehouses.map((warehouse) => (
            <Link
              key={warehouse.id}
              href={`${base}/warehouses/${warehouse.id}`}
              prefetch={false}
              onClick={onNavigate}
              className={cn(itemStyles, "hover:bg-surface-soft")}
            >
              <Warehouse className="size-4.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{warehouse.name}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

const itemStyles =
  "flex min-h-10 items-center gap-2.5 rounded-sm px-2.5 text-body-sm font-medium text-ink";
