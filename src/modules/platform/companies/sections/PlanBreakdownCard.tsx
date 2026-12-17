import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { planLabels, planMonthly } from "../company-labels";
import type { TCompany, TCompanyPlan } from "../companies.types";

type TPlanBreakdownCardProps = {
  companies: TCompany[];
};

const plans: TCompanyPlan[] = ["trial", "starter", "business"];
const planBars: Record<TCompanyPlan, string> = {
  trial: "bg-border-strong",
  starter: "bg-ink",
  business: "bg-primary",
};

export function PlanBreakdownCard(props: TPlanBreakdownCardProps) {
  const { companies } = props;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Companies by plan</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-4">
        <div className="flex h-2 overflow-hidden rounded-full bg-surface-strong" aria-hidden="true">
          {plans.map((plan) => (
            <span
              key={plan}
              className={planBars[plan]}
              style={{ width: `${(countPlan(companies, plan) / companies.length) * 100}%` }}
            />
          ))}
        </div>
        <ul className="flex flex-col gap-2">
          {plans.map((plan) => (
            <li key={plan} className="flex items-center justify-between gap-2 text-body-sm">
              <span className="flex items-center gap-2">
                <span className={`size-2.5 rounded-full ${planBars[plan]}`} aria-hidden="true" />
                {planLabels[plan]}
                {planMonthly[plan] > 0 && (
                  <span className="text-muted">· BDT {planMonthly[plan]}</span>
                )}
              </span>
              <span className="text-title-sm tabular-nums">{countPlan(companies, plan)}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function countPlan(companies: TCompany[], plan: TCompanyPlan) {
  return companies.filter((company) => company.plan === plan).length;
}
