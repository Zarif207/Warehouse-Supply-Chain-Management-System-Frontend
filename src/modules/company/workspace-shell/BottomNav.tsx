"use client";

import { Ellipsis, X } from "lucide-react";
import { useState } from "react";
import { Link } from "@/components/navigation/Link";
import { CloseButton } from "@/components/reusable-components/buttons/CloseButton";
import { fullPageVariants } from "@/components/reusable-components/motion/overlayVariants";
import { PanelOverlay } from "@/components/reusable-components/overlays/PanelOverlay";
import { cn } from "@/lib/cn";
import { CompanyList } from "./CompanyList";
import type { TNavArea, TPhoneItem } from "./workspace-nav";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

type TBottomNavProps = {
  base: string;
  items: TPhoneItem[];
  areas: TNavArea[];
  activeSegment: string | null;
};

// The bottom bar of a phone, with "More" for everything else (UI-26).
export function BottomNav(props: TBottomNavProps) {
  const { base, items, areas, activeSegment } = props;
  const [isMoreOpen, setMoreOpen] = useState(false);
  const isInItems = items.some((item) => item.segments.includes(activeSegment ?? ""));

  return (
    <>
      <nav
        aria-label="Main"
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 flex border-t border-hairline bg-canvas md:hidden print:hidden"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.segments.includes(activeSegment ?? "");
          return (
            <Link
              key={item.segment}
              href={`${base}/${item.segment}`}
              prefetch
              aria-current={isActive ? "page" : undefined}
              className={cn(tabStyles, isActive && "text-primary-text")}
            >
              <Icon className="size-5" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className={cn(tabStyles, "cursor-pointer", !isInItems && activeSegment && "text-primary-text")}
        >
          <Ellipsis className="size-5" aria-hidden="true" />
          More
        </button>
      </nav>

      <PanelOverlay
        isOpen={isMoreOpen}
        onClose={() => setMoreOpen(false)}
        title="More"
        variants={fullPageVariants}
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-surface-soft outline-none"
      >
        <MorePage
          base={base}
          areas={areas}
          activeSegment={activeSegment}
          onClose={() => setMoreOpen(false)}
        />
      </PanelOverlay>
    </>
  );
}

const tabStyles =
  "flex h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1 text-micro-label text-muted";

type TMorePageProps = {
  base: string;
  areas: TNavArea[];
  activeSegment: string | null;
  onClose: () => void;
};

function MorePage(props: TMorePageProps) {
  const { base, areas, activeSegment, onClose } = props;
  const { activeCompany } = useWorkspaceSession();

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-hairline bg-canvas px-4">
        <p className="truncate text-title-md">{activeCompany.name}</p>
        <CloseButton onClick={onClose}>
          <X aria-hidden="true" />
        </CloseButton>
      </header>
      <div className="flex flex-col gap-4 p-4">
        {areas.map((area) => (
          <section key={area.key} className="rounded-md border border-hairline bg-canvas p-2">
            <h2 className="px-3 pt-2 pb-1 text-micro text-muted">{area.label}</h2>
            <ul>
              {area.pages.map((page) => {
                const Icon = page.icon;
                return (
                  <li key={page.segment}>
                    <Link
                      href={`${base}/${page.segment}`}
                      prefetch={false}
                      onClick={onClose}
                      aria-current={page.segment === activeSegment ? "page" : undefined}
                      className="flex min-h-12 items-center gap-3 rounded-sm px-3 text-body-md font-medium aria-[current]:bg-surface-strong"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                      {page.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <section className="rounded-md border border-hairline bg-canvas p-2">
          <CompanyList />
        </section>
      </div>
    </>
  );
}
