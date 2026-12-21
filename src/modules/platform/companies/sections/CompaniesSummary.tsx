import { StatCard } from "@/components/StatCard";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, formatMoney, multiplyMoney } from "@/lib/money";
import type { TPlatformDashboard } from "../../dashboard/platform-dashboard.types";
import type { TPlatformPlan } from "../../plans/plans.types";

type TCompaniesSummaryProps = {
  dashboard: TPlatformDashboard;
  plans: TPlatformPlan[];
};

export function CompaniesSummary(props: TCompaniesSummaryProps) {
  const { dashboard, plans } = props;
  const { companies, plansInUse, openProblemReports } = dashboard;
  const price = (code: string) => plans.find((plan) => plan.code === code)?.monthlyPrice ?? "0";
  const planValue = addMoney(
    multiplyMoney(price("STARTER"), plansInUse.starter),
    multiplyMoney(price("BUSINESS"), plansInUse.business),
  );

  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <li>
        <StatCard
          label="Active companies"
          value={formatCount(companies.active)}
          hint={`${companies.total} in total`}
        />
      </li>
      <li>
        <StatCard
          label="Plan value a month"
          value={formatMoney(planValue)}
          hint="Test mode, nothing charged"
        />
      </li>
      <li>
        <StatCard
          label="Companies on trial"
          value={formatCount(plansInUse.trial)}
          hint="No plan chosen yet"
        />
      </li>
      <li>
        <StatCard
          label="Open problem reports"
          value={formatCount(openProblemReports)}
          hint="Waiting for an answer"
          isProblem={openProblemReports > 0}
        />
      </li>
    </ul>
  );
}
