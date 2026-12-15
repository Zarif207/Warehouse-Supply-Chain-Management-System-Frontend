"use client";

import { useParams, usePathname } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { getVisibleNav, type TStaffPermission, type TWorkspaceRole } from "./workspace-nav";

type TWorkspaceNavProps = {
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
  onNavigate?: () => void;
};

export function WorkspaceNav(props: TWorkspaceNavProps) {
  const { role, permissions, onNavigate } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const pathname = usePathname();
  const groups = getVisibleNav({ role, permissions });
  const base = `/workspace/${companySlug}`;

  return (
    <nav aria-label="Workspace" className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-caption-sm text-muted">{group.label}</p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const href = `${base}/${item.segment}`;
              const active = isActive(pathname, href);
              const Icon = item.icon;
              return (
                <li key={item.segment}>
                  <Link
                    href={href}
                    prefetch={false}
                    onClick={onNavigate}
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

export function WorkspaceNavSkeleton() {
  return (
    <div className="flex flex-col gap-3 px-3" aria-hidden="true">
      {Array.from({ length: 10 }, (_, index) => (
        <Skeleton key={index} className="h-9 w-full" />
      ))}
    </div>
  );
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
