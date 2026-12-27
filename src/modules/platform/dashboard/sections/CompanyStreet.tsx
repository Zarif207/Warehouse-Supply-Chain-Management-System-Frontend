import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { cn } from "@/lib/cn";
import type { TCompany } from "../../companies/companies.types";
import { CompanyHouse } from "../../companies/sections/CompanyHouse";

type TCompanyStreetProps = { companies: TCompany[] };

// One building per company along the road. Every lot carries its own stretch of road, so the street
// wraps into more rows on a narrow screen.
export function CompanyStreet(props: TCompanyStreetProps) {
  const { companies } = props;

  return (
    <div className="mt-4.5">
      <NoResultFoundWrapper data={companies} fallback={<EmptyStreet />}>
        <ul aria-label="Companies on the street" className="flex flex-wrap items-end gap-y-3">
          {companies.map((company, index) => (
            // The first lot has two gaps and the others one, so spare width spreads evenly.
            <li
              key={company.id}
              className={cn("flex min-w-0 flex-col", index === 0 ? "grow-2" : "grow")}
            >
              <div
                className={cn(
                  "flex items-end justify-between gap-6 max-sm:justify-center max-sm:px-4 sm:px-6",
                  index === 0 && "sm:pl-7",
                  index === companies.length - 1 && "sm:pr-7",
                )}
              >
                {index === 0 ? <Tree /> : null}
                <Building company={company} />
                {/* The truck drives behind the first company; trees stand after the others. */}
                {index === 0 ? <Truck /> : <Tree />}
              </div>
              <span className="road relative h-7" />
            </li>
          ))}
        </ul>
      </NoResultFoundWrapper>
    </div>
  );
}

function Building(props: { company: TCompany }) {
  const { company } = props;
  const { id, name, status, warehousesUsed, warehousesLimit } = company;

  return (
    <Link
      href={`/platform/companies?status=all&q=${encodeURIComponent(name)}&company=${encodeURIComponent(id)}`}
      className="flex min-w-0 flex-col items-center gap-1.5 focus-visible:outline-canvas"
    >
      <span className="max-w-47.5 truncate rounded-sm bg-canvas px-3 py-1 text-caption-sm leading-4.5 font-semibold text-ink">
        {name}
      </span>
      {/* The drawing has space under its walls; pulled down, the house stands on the road. */}
      <CompanyHouse
        warehouses={warehousesUsed}
        suspended={status === "SUSPENDED"}
        limit={company.warehousesLimit}
        onBrand
        className="-mb-2 h-23 w-47.5 max-w-full"
      />
      <span className="sr-only">
        {warehousesUsed} of {warehousesLimit} warehouses in use
      </span>
    </Link>
  );
}

function EmptyStreet() {
  return (
    <>
      <div className="flex items-end justify-between px-7">
        <Tree />
        <Truck />
        <Tree />
      </div>
      <span className="road block h-7" />
    </>
  );
}

function Truck() {
  return (
    <TruckMark
      first="fill-canvas"
      second="fill-ink"
      wheel="stroke-ink"
      className="w-30 max-sm:hidden"
    />
  );
}

function Tree() {
  return (
    <span aria-hidden="true" className="relative h-16.5 w-7.5 shrink-0 max-sm:hidden">
      <span className="absolute bottom-0 left-3.25 h-7.5 w-1 bg-ink" />
      <span className="absolute top-0 left-0 h-10.5 w-7.5 rounded-full bg-street-house" />
    </span>
  );
}
