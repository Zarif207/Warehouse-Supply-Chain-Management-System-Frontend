import { AlertCircle, AlertTriangle, ChevronRight, Info, type LucideIcon } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TAlertSeverity, TDashboardAlert } from "../dashboard.types";

type TAlertsSectionProps = {
  alerts: TDashboardAlert[];
  base: string;
};

const severityIcon: Record<TAlertSeverity, LucideIcon> = {
  critical: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

export function AlertsSection(props: TAlertsSectionProps) {
  const { alerts, base } = props;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-display-sm">Needs attention</CardTitle>
        <CardDescription>Open an alert to go to the page that solves it.</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        {alerts.length === 0 ? (
          <p className="text-body-sm text-muted">No alerts. Everything looks fine.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-hairline-soft">
            {alerts.map((alert) => (
              <li key={alert.id}>
                <AlertRow alert={alert} href={`${base}/${alert.segment}`} />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

type TAlertRowProps = {
  alert: TDashboardAlert;
  href: string;
};

function AlertRow(props: TAlertRowProps) {
  const { alert, href } = props;
  const Icon = severityIcon[alert.severity];
  const isCritical = alert.severity === "critical";

  return (
    <Link
      href={href}
      prefetch={false}
      className="flex items-center gap-4 py-4 hover:bg-surface-soft"
    >
      <Icon
        className={isCritical ? "size-5 shrink-0 text-error-strong" : "size-5 shrink-0 text-muted"}
        aria-hidden="true"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-title-sm">{alert.title}</span>
        <span className="text-body-sm text-muted">{alert.detail}</span>
      </span>
      {isCritical && <Badge variant="error">Urgent</Badge>}
      <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
    </Link>
  );
}
