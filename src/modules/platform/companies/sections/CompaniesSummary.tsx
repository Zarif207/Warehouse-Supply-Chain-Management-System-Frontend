import { StatCard } from "@/components/StatCard";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { planMonthly } from "../company-labels";
import type { TCompany } from "../companies.types";

type TCompaniesSummaryProps = {
  companies: TCompany[];
  openProblemReports: number;
};

export function CompaniesSummary(props: TCompaniesSummaryProps) {
  const { companies, openProblemReports } = props;
  const active = companies.filter((company) => company.status === "active").length;
  const planValue = companies
    .filter((company) => company.status === "active")
    .reduce((sum, company) => sum + planMonthly[company.plan], 0);
  const users = companies.reduce((sum, company) => sum + company.usersUsed, 0);
  const warehouses = companies.reduce((sum, company) => sum + company.warehousesUsed, 0);

  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <li>
        <StatCard
          label="Active companies"
          value={formatCount(active)}
          hint={`${companies.length} in total`}
        />
      </li>
      <li>
        <StatCard
          label="Plan value a month"
          value={formatBdt(planValue)}
          hint="Test mode, nothing charged"
        />
      </li>
      <li>
        <StatCard
          label="Users in companies"
          value={formatCount(users)}
          hint={`Across ${formatCount(warehouses)} warehouses`}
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
