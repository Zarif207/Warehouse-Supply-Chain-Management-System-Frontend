"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { platformNavItems } from "./platform-nav";

type TPlatformTopNavProps = {
  // "stacked" is the list inside the mobile menu.
  layout?: "inline" | "stacked";
};

export function PlatformTopNav(props: TPlatformTopNavProps) {
  const { layout = "inline" } = props;
  const pathname = usePathname();

  return (
    <nav
      aria-label="Platform"
      className={cn("flex gap-1", layout === "stacked" ? "flex-col" : "items-center")}
    >
      {platformNavItems.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-10 items-center rounded-sm px-3 text-body-sm font-medium",
              active ? "bg-ink text-canvas" : "text-body hover:bg-surface-soft",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
