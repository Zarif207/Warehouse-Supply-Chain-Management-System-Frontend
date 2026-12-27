import { Building2 } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { cn } from "@/lib/cn";
import { describeSubscription } from "../../companies/company-labels";
import type { TCompany } from "../../companies/companies.types";

// The first few only; "View all" has the rest.
const ROWS = 5;
const columns = ["Company", "Warehouses", "People", "Plan"];

type TCompaniesTableCardProps = { companies: TCompany[] };

export function CompaniesTableCard(props: TCompaniesTableCardProps) {
  const { companies } = props;

  return (
    <section className="min-w-0 rounded-md bg-canvas p-5 shadow-card lg:col-span-2">
      <header className="mb-3.5 flex items-center justify-between gap-3">
        <h2 className="text-lg leading-6.5 font-semibold">Companies</h2>
        <BaseButton
          asChild
          variant="secondary"
          size="sm"
          className="h-8 border-hairline px-3.5 text-caption-sm"
        >
          <Link href="/platform/companies">View all</Link>
        </BaseButton>
      </header>
      <NoResultFoundWrapper
        data={companies}
        icon={Building2}
        title="No company yet"
        description="The first one appears after its owner signs up."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-body-sm">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-2 pb-2 text-caption-sm leading-4.5 font-medium text-muted"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {companies.slice(0, ROWS).map((company) => (
                <CompanyRow key={company.id} company={company} />
              ))}
            </tbody>
          </table>
        </div>
      </NoResultFoundWrapper>
    </section>
  );
}

const cell = "border-t border-hairline-soft px-2 py-2.75 whitespace-nowrap";
const pill = "inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold";

function CompanyRow(props: { company: TCompany }) {
  const { company } = props;
  const { id, name, owner, plan, subscriptionStatus, status } = company;
  const isTrial = subscriptionStatus === "TRIAL";

  return (
    <tr>
      <td className={cell}>
        <Link
          href={`/platform/companies?status=all&q=${encodeURIComponent(name)}&company=${encodeURIComponent(id)}`}
          className="flex items-center gap-3"
        >
          <Avatar name={name} className="bg-primary-soft text-xs text-primary-text" />
          <span className="flex flex-col">
            <span className="font-semibold">{name}</span>
            <span className="text-caption-sm leading-4.5 text-muted">{owner.name}</span>
          </span>
        </Link>
      </td>
      <td className={cell}>
        {company.warehousesUsed} of {company.warehousesLimit}
      </td>
      <td className={cell}>
        {company.usersUsed} of {company.usersLimit}
      </td>
      <td className={cell}>
        <span
          className={cn(
            pill,
            isTrial ? "bg-primary-soft text-primary-text" : "bg-surface-strong text-ink",
          )}
        >
          {plan?.name ?? (isTrial ? "Free trial" : describeSubscription(company))}
        </span>
        {status === "SUSPENDED" ? (
          <span className={cn(pill, "ml-1.5 bg-surface-strong text-ink")}>Suspended</span>
        ) : null}
      </td>
    </tr>
  );
}
