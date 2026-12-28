import type { ReactNode } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";
import { PeopleMarks } from "../../art/PeopleMarks";
import type { TCompany } from "../../companies/companies.types";
import { countOnPlan, countOnTrial, countPaying } from "../../subscriptions/subscription-counts";
import type { TPlatformPlan } from "../plans.types";

// A plan can allow more than can be drawn; the number beside the drawing is always the real one.
const MAX_WAREHOUSES_DRAWN = 5;
const MAX_PEOPLE_DRAWN = 60;

type TPlanComparisonProps = {
  plans: TPlatformPlan[];
  companies: TCompany[];
  onChange: (plan: TPlatformPlan) => void;
};

// One card: the prices on the pink top, then the limits of each plan side by side.
export function PlanComparison(props: TPlanComparisonProps) {
  const { plans, companies, onChange } = props;

  return (
    <section className="@container overflow-hidden rounded-md bg-canvas shadow-card">
      <PlanBanner plans={plans} companies={companies} />
      <div className="road h-5.5" />
      <div className="relative px-3 pt-2 pb-5 md:px-7">
        <table className="w-full table-fixed border-collapse text-center">
          <caption className="sr-only">Plan limits compared</caption>
          <colgroup>
            <col className="w-24 md:w-60" />
            {plans.map((plan) => (
              <col key={plan.id} />
            ))}
          </colgroup>
          <thead className="sr-only">
            <tr>
              <th scope="col">Limit</th>
              {plans.map((plan) => (
                <th key={plan.id} scope="col">
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <PlanRow label="Warehouses" plans={plans}>
              {(plan) => <span className="text-fact tabular-nums">{plan.maxWarehouses}</span>}
            </PlanRow>
            <PlanRow label="People" plans={plans}>
              {(plan) => <PeopleLimit total={plan.maxUsers} />}
            </PlanRow>
            <PlanRow label="Companies on it now" plans={plans}>
              {(plan) => <span className="tabular-nums">{countOnPlan(companies, plan.id)}</span>}
            </PlanRow>
            <tr>
              <td className="border-t border-hairline-soft" />
              {plans.map((plan, index) => (
                <td key={plan.id} className="border-t border-hairline-soft px-1 py-2.75 md:px-2">
                  <BaseButton
                    // One pink button: the biggest plan.
                    variant={index === plans.length - 1 ? "primary" : "secondary"}
                    size="sm"
                    className={cn(
                      "h-auto min-h-9.5 max-w-full px-3 py-1.5 whitespace-normal md:px-5",
                      index === plans.length - 1 ? "font-semibold" : "border-hairline",
                    )}
                    onClick={() => onChange(plan)}
                  >
                    Change {plan.name}
                  </BaseButton>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PlanBanner(props: { plans: TPlatformPlan[]; companies: TCompany[] }) {
  const { plans, companies } = props;
  const trials = countOnTrial(companies);

  return (
    <div className="flex flex-col gap-4 bg-primary px-3 pt-5.5 text-on-primary md:flex-row md:items-end md:gap-0 md:px-7">
      <div className="md:w-60 md:shrink-0 md:pb-4">
        <p className="font-semibold">Companies paying</p>
        <p className="mt-1.5 text-5xl leading-none font-bold tabular-nums">
          {countPaying(companies)}
        </p>
        <p className="text-caption-sm">
          {trials} {trials === 1 ? "is" : "are"} on the free trial
        </p>
      </div>
      <div className="grid min-w-0 flex-1 auto-cols-fr grid-flow-col items-end">
        {plans.map((plan) => (
          <div key={plan.id} className="flex min-w-0 flex-col items-center gap-2 text-center">
            <h2 className="text-board">{plan.name}</h2>
            <p>
              <span className="text-figure leading-none font-bold">
                {formatMoney(plan.monthlyPrice)}
              </span>{" "}
              a month
            </p>
            <PlanWarehouses count={plan.maxWarehouses} />
          </div>
        ))}
      </div>
    </div>
  );
}

type TPlanRowProps = {
  label: string;
  plans: TPlatformPlan[];
  children: (plan: TPlatformPlan) => ReactNode;
};

function PlanRow(props: TPlanRowProps) {
  const { label, plans, children } = props;

  return (
    <tr>
      <th
        scope="row"
        className="border-t border-hairline-soft py-2.75 pr-2 text-left font-semibold md:px-2"
      >
        {label}
      </th>
      {plans.map((plan) => (
        <td key={plan.id} className="border-t border-hairline-soft px-1 py-2.75 md:px-2">
          {children(plan)}
        </td>
      ))}
    </tr>
  );
}

// One small person for each place the plan has.
function PeopleLimit(props: { total: number }) {
  const { total } = props;
  const drawn = Math.min(total, MAX_PEOPLE_DRAWN);

  return (
    <>
      <PeopleMarks
        used={drawn}
        total={drawn}
        className={drawn > 10 ? "mx-auto max-w-82.5 *:size-4" : "justify-center *:size-4.5"}
      />
      <p className="text-caption-sm text-muted tabular-nums">{total}</p>
    </>
  );
}

// One small warehouse for each one the plan allows, ink and white on the pink top.
function PlanWarehouses(props: { count: number }) {
  const { count } = props;
  const drawn = Math.min(count, MAX_WAREHOUSES_DRAWN);

  return (
    <div
      className="flex h-17.5 w-full items-end justify-center gap-1 md:gap-1.5"
      aria-hidden="true"
    >
      {Array.from({ length: drawn }, (_, index) => (
        <span
          key={index}
          className={cn("min-w-0 flex-1", drawn === 1 ? "max-w-27.5" : "max-w-15.5")}
        >
          <svg viewBox="0 0 180 100" className="block h-auto w-full">
            <path d="M6 36L90 2l84 34v10H6z" className="fill-ink" />
            <rect x="18" y="44" width="144" height="52" className="fill-canvas" />
            <rect x="24" y="56" width="132" height="40" rx="2" className="fill-ink" />
            <path d="M27 65h126M27 74h126M27 83h126" className="stroke-canvas" strokeWidth="2" />
            <rect y="96" width="180" height="4" rx="2" className="fill-hairline-soft" />
          </svg>
        </span>
      ))}
    </div>
  );
}
