"use client";

import { Banknote, Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { NotFoundState } from "@/components/NotFoundState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { ShopLedgerView } from "@/modules/company/invoices/ledger/ShopLedgerView";
import { useCanRecordPayment } from "@/modules/company/invoices/services/invoices.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { CreditTermsModal } from "./sections/CreditTermsModal";
import { ShopBanner } from "./sections/ShopBanner";
import { ShopCredit } from "./sections/ShopCredit";
import { ShopHistory } from "./sections/ShopHistory";
import { useShop, useShopLedger } from "./services/customers.service.hooks";

type TShopDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; shopId: string }>;
};

export function ShopDetailsHomeLayout(props: TShopDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<ShopDetailsSkeleton />}>
      <ShopView params={params} />
    </Suspense>
  );
}

// `?view=ledger` shows the bills and payments of the shop (14.4) instead of the shop itself.
function ShopView(props: TShopDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, shopId } = use(params);
  const searchParams = useSearchParams();

  if (searchParams.get("view") === "ledger") {
    return <ShopLedgerView base={`/workspace/${companySlug}`} shopId={shopId} />;
  }

  return (
    <PageBody>
      <ShopContent params={params} />
    </PageBody>
  );
}

function ShopContent(props: TShopDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, shopId } = use(params);
  const { role, membership } = useWorkspaceSession();
  const shop = useShop(shopId);
  const ledger = useShopLedger(shopId);
  const canRecordPayment = useCanRecordPayment(shopId);
  const [isEditing, setEditing] = useState(false);
  const base = `/workspace/${companySlug}`;
  const listHref = `${base}/customers`;

  if (shop.error) {
    const kind = isApiError(shop.error) ? shop.error.kind : "server";
    return (
      <Panel>
        {kind === "not-found" || kind === "validation" ? (
          <NotFoundState
            backHref={listHref}
            backLabel="All shops"
            title="This shop does not exist"
          />
        ) : kind === "forbidden" ? (
          <AccessDenied backHref={listHref} backLabel="All shops" />
        ) : (
          <ErrorState error={shop.error} onRetry={() => shop.refetch()} />
        )}
      </Panel>
    );
  }

  if (!shop.data) return <ShopDetailsSkeleton />;

  const { data } = shop;
  // The owner, a manager and a sales rep sell.
  const canSell = role !== "staff" || membership.permissions.isSalesRep;
  const canChange = role !== "staff";

  return (
    <>
      <PageHeader
        title={data.name}
        description={[data.contactPerson, data.address ?? data.area].filter(Boolean).join(", ")}
        actions={
          <Button asChild variant="secondary">
            <Link href={listHref}>All shops</Link>
          </Button>
        }
      />
      <div className="grid items-stretch gap-4 lg:grid-cols-4">
        <ShopCredit
          shop={data}
          ledgerHref={`${listHref}/${data.id}?view=ledger`}
          onChange={canChange ? () => setEditing(true) : undefined}
        />
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-3">
          <ShopBanner shop={data} bills={ledger.data?.bills} base={base} />
          <ShopHistory
            shop={data}
            ledger={ledger}
            base={base}
            canOrder={canSell}
            className="flex-1"
          />
          {canSell ? (
            <Panel className="flex flex-wrap justify-end gap-3 p-4">
              <ShowIf condition={canRecordPayment}>
                <Button asChild variant="secondary">
                  <Link href={`${listHref}/${data.id}/payment`}>
                    <Banknote />
                    Record payment
                  </Link>
                </Button>
              </ShowIf>
              <Button asChild>
                <Link href={`${base}/sales-orders/new?customerId=${data.id}`}>
                  <Plus />
                  New order
                </Link>
              </Button>
            </Panel>
          ) : null}
        </div>
      </div>
      {canChange ? (
        <CreditTermsModal shop={data} isOpen={isEditing} onClose={() => setEditing(false)} />
      ) : null}
    </>
  );
}

function ShopDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the shop">
      <Skeleton className="h-64 w-full rounded-md" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Skeleton className="h-80 rounded-md lg:col-span-2" />
        <Skeleton className="h-64 rounded-md" />
      </div>
    </div>
  );
}
