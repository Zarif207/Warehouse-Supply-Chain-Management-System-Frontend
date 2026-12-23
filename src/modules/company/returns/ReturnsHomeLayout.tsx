"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ReturnsSection } from "./sections/ReturnsSection";

type TReturnsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ReturnsHomeLayout(props: TReturnsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<ReturnsSkeleton />}>
      <ReturnsContent params={params} />
    </Suspense>
  );
}

function ReturnsContent(props: TReturnsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();

  // A manager checks returned pieces, so staff do not see this page.
  if (role === "staff") {
    return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
  }

  return <ReturnsSection companySlug={companySlug} />;
}

function ReturnsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
