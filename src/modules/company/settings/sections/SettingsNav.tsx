import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";

type TSettingsNavProps = {
  base: string;
  current: "settings" | "subscription";
};

export function SettingsNav(props: TSettingsNavProps) {
  const { base, current } = props;
  const settings = `${base}/settings`;
  const items = [
    { label: "Company details", href: `${settings}#company` },
    { label: "Purchase order approval", href: `${settings}#approvals` },
    { label: "Expiry alerts", href: `${settings}#expiry` },
    { label: "Assistant bubble", href: `${settings}#chat` },
    { label: "Subscription plan", href: `${settings}/subscription`, page: "subscription" },
    { label: "Team and permissions", href: `${base}/employees` },
    { label: "Warehouses and shelves", href: `${base}/warehouses` },
  ];

  return (
    <Panel className="p-2">
      <nav aria-label="Settings sections">
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const isCurrent = item.page === current;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "flex min-h-10 items-center rounded-sm px-3 text-caption hover:bg-surface-strong",
                    isCurrent ? "bg-surface-strong text-ink" : "text-body",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </Panel>
  );
}
