import type { ReactNode } from "react";
import { SiteFooter } from "@/modules/public/layout/SiteFooter";
import { SiteNav } from "@/modules/public/layout/SiteNav";

type TPublicShellProps = {
  children: ReactNode;
};

export function PublicShell(props: TPublicShellProps) {
  const { children } = props;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-canvas focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
