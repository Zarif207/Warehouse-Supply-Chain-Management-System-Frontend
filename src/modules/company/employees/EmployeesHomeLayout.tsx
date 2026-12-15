import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { demoEmployees, demoWarehouseOptions } from "./employees.demo";
import { EmployeesSection } from "./sections/EmployeesSection";

type TEmployeesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function EmployeesHomeLayout(props: TEmployeesHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Employees"
        description="Invite your team and choose what each person can do and where."
      />
      <Suspense fallback={<EmployeesSkeleton />}>
        <EmployeesContent params={params} />
      </Suspense>
    </div>
  );
}

async function EmployeesContent(props: TEmployeesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;

  // Only the owner invites employees, sets permissions and makes accounts inactive (PRD roles table).
  // The backend enforces this too; this only shapes the screen.
  if (placeholderSession.role !== "owner") {
    return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
  }

  return <EmployeesSection initialEmployees={demoEmployees} warehouses={demoWarehouseOptions} />;
}

function EmployeesSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
