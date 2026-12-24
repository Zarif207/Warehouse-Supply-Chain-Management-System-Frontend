import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/money";
import type { TMember } from "@/modules/company/employees/employees.types";

type TApprovalLimitsSectionProps = {
  managers: TMember[];
  employeesHref: string;
};

// Read only: each limit belongs to one manager and is changed in one place, the Employees page.
export function ApprovalLimitsSection(props: TApprovalLimitsSectionProps) {
  const { managers, employeesHref } = props;

  return (
    <section id="approvals" aria-labelledby="approvals-heading" className="scroll-mt-20">
      <Card>
        <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle id="approvals-heading">Purchase order approval</CardTitle>
            <CardDescription>
              You approve every order, unless a manager may approve up to a set amount. You always
              get a notice when a manager approves one.
            </CardDescription>
          </div>
          <Button asChild variant="secondary" size="sm">
            <Link href={employeesHref}>Change in Employees</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {managers.length === 0 ? (
            <p className="text-body-sm text-muted">
              No managers yet. Every purchase order waits for you.
            </p>
          ) : (
            <ul className="flex flex-col divide-y divide-hairline-soft">
              {managers.map((manager) => (
                <li
                  key={manager.id}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="flex flex-col">
                    <span className="text-title-sm">{manager.name}</span>
                    <span className="text-body-sm text-muted">
                      {manager.warehouses.map((warehouse) => warehouse.name).join(", ")}
                    </span>
                  </div>
                  <span className="text-body-sm tabular-nums">
                    {manager.canApprovePo && manager.approvalLimitAmount
                      ? `Approves up to ${formatMoney(manager.approvalLimitAmount)}`
                      : "Cannot approve"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
