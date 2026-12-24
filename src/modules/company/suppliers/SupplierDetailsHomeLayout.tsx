"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { usePurchaseOrders } from "@/modules/company/purchase-orders/services/purchase-orders.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { SupplierDetailsSection } from "./sections/SupplierDetailsSection";
import { useSupplier, useSupplierPayables } from "./services/suppliers.service.hooks";

type TSupplierDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; supplierId: string }>;
};

export function SupplierDetailsHomeLayout(props: TSupplierDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TSupplierDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, supplierId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role } = useWorkspaceSession();
  const supplierQuery = useSupplier(supplierId);
  const payablesQuery = useSupplierPayables(supplierId);
  // The first page is enough here: the page shows the latest orders of this supplier.
  const ordersQuery = usePurchaseOrders({ query: "", status: "all", supplierId });

  // Suppliers and what is owed to them are for the owner and managers.
  if (role === "staff") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }
  const failed = supplierQuery.isError
    ? supplierQuery
    : payablesQuery.isError
      ? payablesQuery
      : null;
  if (failed?.error) {
    const error = failed.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => failed.refetch()} />;
  }
  if (!supplierQuery.data || !payablesQuery.data) return <DetailsSkeleton />;
  const supplier = supplierQuery.data;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`${base}/suppliers`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Suppliers
      </Link>
      <SupplierDetailsSection
        supplier={supplier}
        payables={payablesQuery.data}
        orders={ordersQuery.data?.pages.flatMap((page) => page.data) ?? []}
        companySlug={companySlug}
      />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-32" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
