"use client";

import type { LucideIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";

export type TSidebarNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type TSidebarNavGroup = {
  label: string;
  items: TSidebarNavItem[];
};

type TSidebarNavProps = {
  groups: TSidebarNavGroup[];
  ariaLabel: string;
};

export function SidebarNav(props: TSidebarNavProps) {
  const { groups, ariaLabel } = props;
  const pathname = usePathname();

  return (
    <nav aria-label={ariaLabel} className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-caption-sm text-muted">{group.label}</p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = isActive(pathname, item.href);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-sm px-3 py-2.5 text-body-sm",
                      active
                        ? "bg-surface-strong text-ink"
                        : "text-muted hover:bg-surface-soft hover:text-ink",
                    )}
                  >
                    <Icon className="size-5 shrink-0" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
