"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { usePortalCompany } from "../portal-company";
import { usePortalOrder } from "../services/portal.service.hooks";
import { PortalOrderDetailsSection } from "./sections/PortalOrderDetailsSection";

type TPortalOrderDetailsHomeLayoutProps = {
  params: Promise<{ purchaseOrderId: string }>;
};

export function PortalOrderDetailsHomeLayout(props: TPortalOrderDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TPortalOrderDetailsHomeLayoutProps) {
  const { params } = props;
  const { purchaseOrderId } = use(params);
  const { company } = usePortalCompany();
  const orderQuery = usePortalOrder(purchaseOrderId);

  let body = <DetailsSkeleton />;
  if (orderQuery.isError) {
    // A supplier sees only the orders sent to them, so an unknown id is "not found".
    if (isApiError(orderQuery.error) && orderQuery.error.kind === "not-found") notFound();
    body = <ErrorState message={orderQuery.error.message} onRetry={() => orderQuery.refetch()} />;
  } else if (orderQuery.data) {
    body = <PortalOrderDetailsSection order={orderQuery.data} companyName={company.name} />;
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/portal/purchase-orders"
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Purchase orders
      </Link>
      {body}
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
