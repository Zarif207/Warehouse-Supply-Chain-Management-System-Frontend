"use client";

import { Banknote } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { NotFoundState } from "@/components/NotFoundState";
import { Link } from "@/components/navigation/Link";
import { PageBody, Panel } from "@/components/Panel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { ShopLedgerView } from "@/modules/company/invoices/ledger/ShopLedgerView";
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
  // The owner, a manager and a sales rep sell and take money.
  const canSell = role !== "staff" || membership.permissions.isSalesRep;
  const canChange = role !== "staff";

  return (
    <>
      <ShopBanner
        shop={data}
        bills={ledger.data?.bills}
        base={base}
        canOrder={canSell}
        canRecord={canSell}
      />
      <div className="grid items-start gap-5 lg:grid-cols-3">
        <ShopHistory
          shop={data}
          ledger={ledger}
          base={base}
          canOrder={canSell}
          className="lg:col-span-2"
        />
        <ShopCredit
          shop={data}
          ledgerHref={`${listHref}/${data.id}?view=ledger`}
          onChange={canChange ? () => setEditing(true) : undefined}
        />
      </div>
      {canChange ? (
        <CreditTermsModal shop={data} isOpen={isEditing} onClose={() => setEditing(false)} />
      ) : null}
      {canSell ? (
        <Panel className="sticky bottom-16 z-10 flex p-3 shadow-float md:hidden">
          <Button asChild className="w-full">
            <Link href={`${listHref}/${data.id}/payment`}>
              <Banknote aria-hidden="true" />
              Record payment
            </Link>
          </Button>
        </Panel>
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
