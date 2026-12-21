"use client";

import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useShop } from "@/modules/company/shops/services/shops.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { RecordPaymentSection } from "./sections/RecordPaymentSection";
import { useCollections, useShopLedger } from "./services/payments.service.hooks";

type TRecordPaymentHomeLayoutProps = {
  params: Promise<{ companySlug: string; shopId: string }>;
};

export function RecordPaymentHomeLayout(props: TRecordPaymentHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<PaymentSkeleton />}>
      <PaymentContent params={params} />
    </Suspense>
  );
}

function PaymentContent(props: TRecordPaymentHomeLayoutProps) {
  const { params } = props;
  const { companySlug, shopId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role, permissions, userName } = useWorkspaceSession();

  // The owner, a manager and an SR record payments. Other staff cannot.
  const canRecord = role !== "staff" || permissions.includes("take-sales-orders");
  const shopQuery = useShop(shopId);
  const ledgerQuery = useShopLedger(shopId);
  // Collections show money of every collector, so only a manager or the owner reads them.
  const collectionsQuery = useCollections(role !== "staff");
  if (!canRecord) {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }
  if (shopQuery.isPending || ledgerQuery.isPending) return <PaymentSkeleton />;
  if (shopQuery.isError || ledgerQuery.isError) {
    const failed = shopQuery.isError ? shopQuery.error : ledgerQuery.error!;
    if (isApiError(failed) && failed.kind === "not-found") notFound();
    if (isApiError(failed) && failed.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return (
      <ErrorState
        message={failed.message}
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
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-body-sm">
        <Link href={`${base}/customers`} className="text-muted hover:text-ink">
          Shops and dues
        </Link>
        <span className="text-muted" aria-hidden="true">
          /
        </span>
        <Link href={`${base}/customers/${shop.id}`} className="text-muted hover:text-ink">
          {shop.name}
        </Link>
        <span className="text-muted" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Record a payment</span>
      </nav>
      <RecordPaymentSection
        shop={shop}
        ledger={ledgerQuery.data}
        collections={collectionsQuery.data ?? []}
        receivedBy={userName}
        canConfirm={role !== "staff"}
        shopHref={`${base}/customers/${shop.id}`}
      />
    </div>
  );
}

function PaymentSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-64" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
