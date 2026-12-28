"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { WaitingBadge } from "@/modules/shared/app-shell/SidebarLink";
import { usePortalDashboard } from "../services/portal.service.hooks";
import { portalNavItems } from "./portal-nav";

// The orders that wait for an answer, shown on "Purchase orders".
function useNavState() {
  const pathname = usePathname();
  const waiting = usePortalDashboard().data?.newOrders ?? 0;
  return portalNavItems.map((item) => ({
    ...item,
    isActive: pathname === item.href || pathname.startsWith(`${item.href}/`),
    count: item.href === "/portal/purchase-orders" ? waiting : 0,
  }));
}

export function PortalSideNav() {
  const items = useNavState();

  return (
    <nav aria-label="Supplier portal" className="flex flex-col gap-1">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch
            aria-current={item.isActive ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-sm px-3 text-body-sm font-medium",
              item.isActive
                ? "bg-primary font-semibold text-on-primary"
                : "text-ink hover:bg-surface-soft",
            )}
          >
            <Icon className="size-4.5 shrink-0" aria-hidden="true" />
            <span className="flex-1">{item.label}</span>
            <WaitingBadge count={item.count} isInverted={item.isActive} />
          </Link>
        );
      })}
    </nav>
  );
}

export function PortalBottomNav() {
  const items = useNavState();

  return (
    <nav
      aria-label="Supplier portal"
      className="safe-bottom fixed inset-x-0 bottom-0 z-40 flex border-t border-hairline-soft bg-canvas lg:hidden print:hidden"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch
            aria-current={item.isActive ? "page" : undefined}
            className={cn(
              "flex h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1 text-micro-label",
              item.isActive ? "text-primary-text" : "text-muted",
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
            {item.count > 0 ? `${item.short} (${item.count})` : item.short}
          </Link>
        );
      })}
    </nav>
  );
}
