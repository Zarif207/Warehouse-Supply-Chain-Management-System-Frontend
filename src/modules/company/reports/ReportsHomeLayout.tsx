"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getDemoReports } from "./reports.demo";
import { ReportsSection } from "./sections/ReportsSection";

type TReportsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ReportsHomeLayout(props: TReportsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<ReportsSkeleton />}>
      <ReportsContent params={params} />
    </Suspense>
  );
}

function ReportsContent(props: TReportsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const base = `/workspace/${companySlug}`;

  // Owner and managers read reports; staff do not. The backend enforces this too.
  if (role === "staff") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  return <ReportsSection data={getDemoReports(role)} base={base} />;
}

// The header sits in the section because it holds the period filter. This skeleton keeps the same
// shape while the section loads.
function ReportsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <PageHeader title="Reports" description="Stock value, shop dues and losses." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-32 w-full" />
        ))}
      </div>
      <Skeleton className="h-80 w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
