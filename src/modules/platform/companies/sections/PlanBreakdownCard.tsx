import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/money";
import type { TPlatformDashboard } from "../../dashboard/platform-dashboard.types";
import type { TPlatformPlan } from "../../plans/plans.types";

type TPlanBreakdownCardProps = {
  plansInUse: TPlatformDashboard["plansInUse"];
  plans: TPlatformPlan[];
};

const rows = [
  { key: "trial", label: "Free trial", code: null, bar: "bg-border-strong" },
  { key: "starter", label: "Starter", code: "STARTER", bar: "bg-ink" },
  { key: "business", label: "Business", code: "BUSINESS", bar: "bg-primary" },
] as const;

export function PlanBreakdownCard(props: TPlanBreakdownCardProps) {
  const { plansInUse, plans } = props;
  const total = Math.max(1, plansInUse.trial + plansInUse.starter + plansInUse.business);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Companies by plan</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-4">
        <div className="flex h-2 overflow-hidden rounded-full bg-surface-strong" aria-hidden="true">
          {rows.map((row) => (
            <span
              key={row.key}
              className={row.bar}
              style={{ width: `${(plansInUse[row.key] / total) * 100}%` }}
            />
          ))}
        </div>
        <ul className="flex flex-col gap-2">
          {rows.map((row) => {
            const price = plans.find((plan) => plan.code === row.code)?.monthlyPrice;
            return (
              <li key={row.key} className="flex items-center justify-between gap-2 text-body-sm">
                <span className="flex items-center gap-2">
                  <span className={`size-2.5 rounded-full ${row.bar}`} aria-hidden="true" />
                  {row.label}
                  {price && <span className="text-muted">· {formatMoney(price)}</span>}
                </span>
                <span className="text-title-sm tabular-nums">{plansInUse[row.key]}</span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
