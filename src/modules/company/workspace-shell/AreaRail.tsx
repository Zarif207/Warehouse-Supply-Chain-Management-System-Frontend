"use client";

import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { UserMenu } from "./UserMenu";
import type { TNavArea } from "./workspace-nav";

type TAreaRailProps = {
  base: string;
  areas: TNavArea[];
  activeKey: TNavArea["key"] | null;
  // Below 1280px the panel opens from the rail instead of standing beside it.
  onOpenArea: (key: TNavArea["key"]) => void;
};

// The dark rail of screen 1.1: the mark, the areas and the account.
export function AreaRail(props: TAreaRailProps) {
  const { base, areas, activeKey, onOpenArea } = props;

  return (
    <aside className="sticky top-0 hidden h-svh w-19 shrink-0 flex-col items-center gap-1.5 bg-ink py-4 md:flex print:hidden">
      <Mark />
      <nav aria-label="Areas" className="flex flex-1 flex-col items-center gap-1.5 overflow-y-auto pt-3">
        {areas.map((area) => {
          const Icon = area.icon;
          const isActive = area.key === activeKey;
          const tile = cn(
            "h-14 w-15 shrink-0 flex-col items-center justify-center gap-1 rounded-md text-micro-label",
            isActive ? "bg-canvas text-ink" : "text-border-strong hover:text-canvas",
          );
          const content = (
            <>
              <Icon className="size-5" aria-hidden="true" />
              {area.label}
            </>
          );
          return (
            <div key={area.key}>
              <Link
                href={`${base}/${area.pages[0].segment}`}
                prefetch
                aria-current={isActive ? "true" : undefined}
                className={cn(tile, "hidden xl:flex")}
              >
                {content}
              </Link>
              <button
                type="button"
                aria-current={isActive ? "true" : undefined}
                onClick={() => onOpenArea(area.key)}
                className={cn(tile, "flex cursor-pointer xl:hidden")}
              >
                {content}
              </button>
            </div>
          );
        })}
      </nav>
      <UserMenu />
    </aside>
  );
}

function Mark() {
  return (
    <span
      className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-display-sm text-on-primary"
      aria-label="StockFlow"
      role="img"
    >
      S
    </span>
  );
}
