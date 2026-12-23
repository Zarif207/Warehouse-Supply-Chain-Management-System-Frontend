"use client";

import { useCallback, useRef, useState } from "react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { NAV_ENTRIES, type TMegaMenu } from "@/modules/public/layout/navigation.data";
import { useDismissibleMenu } from "@/modules/public/layout/useDismissibleMenu";
import { CHEVRON_DOWN_PATH, LineIcon } from "@/modules/public/ui/LineIcon";

const ENTRY_CLASSES =
  "flex min-h-11 items-center gap-1 rounded-sm px-1.5 text-sm font-semibold whitespace-nowrap text-ink transition-colors hover:text-primary motion-reduce:transition-none lg:px-3 lg:text-base over-dark-hero:text-canvas over-dark-hero:hover:text-highlight";

// Desktop links. The open panel spans the whole header, so the list items stay unpositioned.
export function MegaMenu() {
  const navRef = useRef<HTMLElement>(null);
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const close = useCallback(() => setOpenLabel(null), []);
  useDismissibleMenu(navRef, openLabel !== null, close);

  return (
    <nav ref={navRef} aria-label="Website" className="hidden md:block">
      <ul className="flex items-center">
        {NAV_ENTRIES.map((entry) => {
          if (entry.kind === "link") {
            return (
              <li key={entry.label}>
                <Link href={entry.href} className={ENTRY_CLASSES} onClick={close}>
                  {entry.label}
                </Link>
              </li>
            );
          }

          const isOpen = entry.label === openLabel;
          return (
            <li key={entry.label}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenLabel(isOpen ? null : entry.label)}
                className={cn(ENTRY_CLASSES, "cursor-pointer")}
              >
                {entry.label}
                <LineIcon
                  path={CHEVRON_DOWN_PATH}
                  className={cn(
                    "size-3.5 transition-transform motion-reduce:transition-none",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              {isOpen && <MegaMenuPanel menu={entry.menu} onNavigate={close} />}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

type TMegaMenuPanelProps = {
  menu: TMegaMenu;
  onNavigate: () => void;
};

function MegaMenuPanel(props: TMegaMenuPanelProps) {
  const { menu, onNavigate } = props;
  const { columns, promo } = menu;

  return (
    <div className="absolute inset-x-0 top-full border-t border-hairline bg-canvas text-ink shadow-float">
      <div className="mx-auto flex max-w-page flex-col gap-7 px-5 py-7 sm:px-8 lg:flex-row">
        <div className="grid flex-1 grid-cols-2 gap-5 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
          {columns.map((column) => (
            <div key={column.heading}>
              <p className="px-2.5 pb-2 text-sm font-semibold text-muted">{column.heading}</p>
              <ul>
                {column.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="flex gap-3 rounded-sm p-2.5 hover:bg-surface-soft"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-strong text-primary-active">
                        <LineIcon path={item.iconPath} className="size-4.5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{item.label}</span>
                        <span className="block text-sm text-muted">{item.description}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-start gap-3 rounded-md bg-ink p-6 text-on-dark lg:w-64 lg:shrink-0">
          <p className="text-xs font-semibold text-highlight">Live every Tuesday</p>
          <p className="text-lg leading-snug font-bold text-canvas">{promo.title}</p>
          <p className="text-sm">{promo.text}</p>
          <Link
            href={promo.href}
            onClick={onNavigate}
            className="mt-auto inline-flex min-h-11 items-center rounded-sm bg-highlight px-4 text-sm font-semibold text-ink"
          >
            {promo.action}
          </Link>
        </div>
      </div>
    </div>
  );
}
