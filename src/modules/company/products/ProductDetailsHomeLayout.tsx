"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import {
  useInventoryProduct,
  useStockMovements,
} from "@/modules/company/inventory/services/inventory.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { useProduct } from "./services/products.service.hooks";
import { ProductDetailsSection } from "./sections/ProductDetailsSection";

type TProductDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; productId: string }>;
};

export function ProductDetailsHomeLayout(props: TProductDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TProductDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, productId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role } = useWorkspaceSession();
  const productQuery = useProduct(productId);
  const stockQuery = useInventoryProduct(productId);
  const movementsQuery = useStockMovements({
    query: "",
    warehouseId: "all",
    type: "all",
    productId,
  });

  const failed = productQuery.isError ? productQuery : stockQuery.isError ? stockQuery : null;
  if (failed?.error) {
    const error = failed.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => failed.refetch()} />;
  }
  if (!productQuery.data || !stockQuery.data) return <DetailsSkeleton />;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`${base}/products`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Products
      </Link>
      <ProductDetailsSection
        product={productQuery.data}
        stock={stockQuery.data}
        recentMovements={(movementsQuery.data?.pages[0]?.data ?? []).slice(0, 5)}
        companySlug={companySlug}
        canManage={role !== "staff"}
      />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-32" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
