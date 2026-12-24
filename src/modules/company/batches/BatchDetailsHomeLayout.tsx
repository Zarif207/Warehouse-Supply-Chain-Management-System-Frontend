"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { BatchDetailsSection } from "./sections/BatchDetailsSection";
import { useBatchJourney } from "./services/batches.service.hooks";

type TBatchDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; batchId: string }>;
};

export function BatchDetailsHomeLayout(props: TBatchDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TBatchDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, batchId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role } = useWorkspaceSession();
  const journeyQuery = useBatchJourney(batchId);

  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;

  let body = <DetailsSkeleton />;
  if (journeyQuery.isError) {
    const error = journeyQuery.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    body =
      isApiError(error) && error.kind === "forbidden" ? (
        <AccessDenied backHref={`${base}/dashboard`} />
      ) : (
        <ErrorState message={error.message} onRetry={() => journeyQuery.refetch()} />
      );
  } else if (journeyQuery.data) {
    body = <BatchDetailsSection journey={journeyQuery.data} base={base} />;
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`${base}/batches`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Batches
      </Link>
      {body}
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
