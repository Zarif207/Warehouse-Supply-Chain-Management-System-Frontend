import type { LucideIcon } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";

type TSidebarLinkProps = {
  href: string;
  label: string;
  isActive: boolean;
  icon?: LucideIcon;
  count?: number;
};

export function SidebarLink(props: TSidebarLinkProps) {
  const { href, label, isActive, icon: Icon, count } = props;

  return (
    <Link
      href={href}
      prefetch
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-9 shrink-0 items-center gap-2.5 rounded-sm px-2.5 text-body-sm",
        isActive ? "bg-primary font-semibold text-on-primary" : "text-ink hover:bg-surface-soft",
      )}
    >
      {Icon ? <Icon className="size-4.5 shrink-0" aria-hidden="true" /> : null}
      <span className="flex-1 truncate">{label}</span>
      <WaitingBadge count={count} isInverted={isActive} />
    </Link>
  );
}

// Pink means "needs you". On the pink of the open page it turns white.
export function WaitingBadge(props: { count?: number; isInverted?: boolean }) {
  const { count, isInverted } = props;
  if (!count) return null;

  return (
    <span
      className={cn(
        "flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-micro tabular-nums",
        isInverted ? "bg-canvas text-primary-text" : "bg-primary text-on-primary",
      )}
    >
      {count}
      <span className="sr-only"> waiting</span>
    </span>
  );
}
