"use client";

import { Suspense, use } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoDeliveries, demoDispatchStaff } from "./dispatch.demo";
import { DispatchSection } from "./sections/DispatchSection";

type TDispatchHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function DispatchHomeLayout(props: TDispatchHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DispatchSkeleton />}>
      <DispatchContent params={params} />
    </Suspense>
  );
}

function DispatchContent(props: TDispatchHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();

  // Staff complete deliveries with the code; only a manager or the owner assigns, dispatches and overrides.
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Deliveries"
        description="When the goods leave, the shop gets a tracking link and a 6-digit code. Staff enter the code at the shop."
        actions={
          <Button variant="secondary" asChild>
            <Link href={`/workspace/${companySlug}/picking`}>Back to pick and pack</Link>
          </Button>
        }
      />
      <DispatchSection
        initialDeliveries={demoDeliveries}
        canManage={role !== "staff"}
        staffNames={demoDispatchStaff}
      />
    </div>
  );
}

function DispatchSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
