"use client";

import { useCallback, useRef, useState } from "react";
import { Link } from "@/components/navigation/Link";
import { NAV_ENTRIES, type TMegaMenu } from "@/modules/public/layout/navigation.data";
import { useDismissibleMenu } from "@/modules/public/layout/useDismissibleMenu";
import { ButtonLink } from "@/modules/public/ui/ButtonLink";
import { CHEVRON_DOWN_PATH, LineIcon } from "@/modules/public/ui/LineIcon";

const MENU_PATH = "M4 7h16M4 12h16M4 17h16";
const CLOSE_PATH = "M6 6l12 12M18 6L6 18";
const ROW_CLASSES = "flex min-h-12 items-center justify-between font-semibold";

// Everything from the desktop header, below the md breakpoint.
export function MobileMenu() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  useDismissibleMenu(containerRef, isOpen, close);

  return (
    <div ref={containerRef} className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label="Menu"
        onClick={() => setIsOpen(!isOpen)}
        className="flex size-11 cursor-pointer items-center justify-center rounded-sm text-ink over-dark-hero:text-canvas"
      >
        <LineIcon path={isOpen ? CLOSE_PATH : MENU_PATH} className="size-6" />
      </button>
      {isOpen && (
        <nav
          aria-label="Website"
          className="absolute inset-x-0 top-full border-t border-hairline bg-canvas px-5 pt-2 pb-6 text-ink shadow-float"
        >
          <ul className="divide-y divide-hairline-soft">
            {NAV_ENTRIES.map((entry) => (
              <li key={entry.label}>
                {entry.kind === "menu" ? (
                  <MobileMenuGroup label={entry.label} menu={entry.menu} onNavigate={close} />
                ) : (
                  <Link href={entry.href} onClick={close} className={ROW_CLASSES}>
                    {entry.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link href="/login" onClick={close} className={ROW_CLASSES}>
                Sign in
              </Link>
            </li>
          </ul>
          <ButtonLink href="/register-company" className="mt-4 w-full">
            Start free trial
          </ButtonLink>
        </nav>
      )}
    </div>
  );
}

type TMobileMenuGroupProps = {
  label: string;
  menu: TMegaMenu;
  onNavigate: () => void;
};

function MobileMenuGroup(props: TMobileMenuGroupProps) {
  const { label, menu, onNavigate } = props;

  return (
    <details className="group">
      <summary className={`${ROW_CLASSES} cursor-pointer list-none`}>
        {label}
        <LineIcon path={CHEVRON_DOWN_PATH} className="size-4 group-open:rotate-180" />
      </summary>
      <div className="flex flex-col gap-4 pb-4">
        {menu.columns.map((column) => (
          <div key={column.heading}>
            <p className="text-sm font-semibold text-muted">{column.heading}</p>
            <ul>
              {column.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="flex min-h-11 items-center gap-3 text-sm"
                  >
                    <LineIcon path={item.iconPath} className="size-4.5 text-primary-active" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}
