"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { TruckMark } from "@/components/art/TruckMark";
import { AccountMenu } from "@/modules/shared/app-shell/AccountMenu";
import { BottomNav } from "@/modules/shared/app-shell/BottomNav";
import { ShellGreeting } from "@/modules/shared/app-shell/ShellGreeting";
import { SidebarLink } from "@/modules/shared/app-shell/SidebarLink";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import { PlatformLogOutButton } from "./PlatformLogOutButton";
import { platformHeadings, platformPages } from "./platform-nav";

type TPlatformShellProps = {
  children: ReactNode;
};

const ROLE = "Platform owner";

// The same frame as the company workspace (screen 1.1), with the platform owner's own menu.
export function PlatformShell(props: TPlatformShellProps) {
  const { children } = props;

  return (
    <div className="isolate mx-auto flex min-h-svh w-full max-w-page border-hairline bg-surface-soft xl:border-x">
      <Suspense fallback={<NavSkeleton />}>
        <Navigation />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-hairline bg-canvas px-3 sm:px-8">
          <Suspense fallback={null}>
            <Heading />
          </Suspense>
          <PlatformLogOutButton className="ml-auto" />
        </header>
        <main className="flex-1 px-4 py-5 pb-24 sm:px-8 lg:pb-8">{children}</main>
      </div>
    </div>
  );
}

// The session guard above has already loaded the user.
function useOwnerName() {
  return useMe().data?.user.name ?? ROLE;
}

function Heading() {
  const pathname = usePathname();
  const name = useOwnerName();
  const heading = platformHeadings[pathname];
  if (heading) {
    return (
      <div className="min-w-0">
        <h1 className="truncate text-display-sm">{heading.title}</h1>
        <p className="truncate text-caption-sm text-muted max-sm:hidden">{heading.line}</p>
      </div>
    );
  }

  return (
    <>
      <p className="truncate text-title-md lg:hidden">{ROLE}</p>
      {pathname === "/platform/dashboard" ? <ShellGreeting name={name} /> : null}
    </>
  );
}

function Navigation() {
  const pathname = usePathname();
  const name = useOwnerName();
  // "problem-reports/<id>" keeps "problem-reports" marked.
  const activeSegment = pathname.split("/")[2] ?? null;
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return (
    <>
      <aside className="sticky top-0 hidden h-svh w-63 shrink-0 flex-col gap-3 border-r border-hairline bg-canvas px-3.5 py-3 lg:flex">
        <div className="flex items-center gap-2.5 p-1">
          <TruckMark first="fill-primary" second="fill-ink" wheel="stroke-ink" className="w-11.5" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-title-md">StockFlow</span>
            <span className="block text-caption-sm text-muted">{ROLE}</span>
          </span>
        </div>
        <nav aria-label="Platform" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
          {platformPages.map((page) => (
            <SidebarLink
              key={page.segment}
              href={`/platform/${page.segment}`}
              label={page.label}
              icon={page.icon}
              isActive={page.segment === activeSegment}
            />
          ))}
        </nav>
        <AccountMenu name={name} initials={initials} roleLabel={ROLE} />
      </aside>
      <BottomNav
        base="/platform"
        items={platformPages.slice(0, 3).map((page) => ({ ...page, segments: [page.segment] }))}
        areas={[{ key: "platform", label: ROLE, pages: platformPages }]}
        activeSegment={activeSegment}
        title="StockFlow"
        account={<PlatformLogOutButton className="w-full" />}
      />
    </>
  );
}

// The sidebar is there at once; only names are missing while the path is read.
function NavSkeleton() {
  return (
    <div className="sticky top-0 hidden h-svh w-63 shrink-0 border-r border-hairline bg-canvas lg:block" />
  );
}
