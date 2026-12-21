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
import { ShopDetailsSection } from "./sections/ShopDetailsSection";
import { useShopLedger } from "@/modules/company/payments/services/payments.service.hooks";
import { useShop } from "./services/shops.service.hooks";

type TShopDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; shopId: string }>;
};

export function ShopDetailsHomeLayout(props: TShopDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TShopDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, shopId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role, permissions, membership } = useWorkspaceSession();

  const canView = role !== "staff" || permissions.includes("take-sales-orders");
  // The hook runs for every role; `enabled` is not needed because the backend answers 403 anyway.
  const shopQuery = useShop(shopId);
  const ledgerQuery = useShopLedger(shopId);

  if (!canView) {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }
  if (shopQuery.isPending || ledgerQuery.isPending) return <DetailsSkeleton />;
  if (shopQuery.isError || ledgerQuery.isError) {
    const error = shopQuery.isError ? shopQuery.error : ledgerQuery.error!;
    if (isApiError(error) && error.kind === "not-found") notFound();
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return (
      <ErrorState
        message={error.message}
        onRetry={() => {
          void shopQuery.refetch();
          void ledgerQuery.refetch();
        }}
      />
    );
  }
  const shop = shopQuery.data;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`${base}/customers`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Shops and dues
      </Link>
      <ShopDetailsSection
        shop={shop}
        ledger={ledgerQuery.data}
        canReverse={role !== "staff"}
        companySlug={companySlug}
        // Only the owner and managers change the credit terms of a shop.
        canEdit={role !== "staff"}
        warehouses={membership.warehouses}
      />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
