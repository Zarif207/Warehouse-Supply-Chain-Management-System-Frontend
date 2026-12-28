"use client";

import { Banknote, Printer } from "lucide-react";
import { useState } from "react";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { formatMoney } from "@/lib/money";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { NotFoundState } from "@/components/NotFoundState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import type { TShopPayment } from "../invoices.types";
import { billOpen, isPositive, plural } from "../money";
import { RecordPaymentModal } from "../payment/RecordPaymentModal";
import { PrintSheetStyle } from "../sections/PrintSheetStyle";
import {
  useCanRecordPayment,
  useShopAccount,
  useShopContact,
} from "../services/invoices.service.hooks";
import { LedgerBills } from "./LedgerBills";
import { OwesNow } from "./OwesNow";
import { PaymentDrawer } from "./PaymentDrawer";

type TShopLedgerViewProps = {
  // "/workspace/{slug}"
  base: string;
  shopId: string;
};

// The bills and payments of one shop: what is open, what is paid and what it owes now.
export function ShopLedgerView(props: TShopLedgerViewProps) {
  const { base, shopId } = props;
  const query = useShopAccount(shopId);
  const contact = useShopContact(shopId);
  const canRecord = useCanRecordPayment(shopId);
  const [isPaying, setPaying] = useState(false);
  const [payment, setPayment] = useState<TShopPayment>();
  const [isPaymentOpen, setPaymentOpen] = useState(false);
  const account = query.data;

  if (!account) {
    const kind = isApiError(query.error) ? query.error.kind : "";
    if (!query.error) return <LedgerSkeleton />;
    return (
      <PageBody>
        <Panel>
          {kind === "not-found" ? (
            <NotFoundState
              backHref={`${base}/customers`}
              backLabel="All shops"
              title="This shop does not exist"
            />
          ) : kind === "forbidden" ? (
            <AccessDenied backHref={`${base}/customers`} backLabel="All shops" />
          ) : (
            <ErrorState error={query.error} onRetry={() => query.refetch()} />
          )}
        </Panel>
      </PageBody>
    );
  }

  // Below `lg` the button stays at the foot of the page, so the header does not repeat it.
  const recordButton = (className?: string) => (
    <BaseButton className={className} onClick={() => setPaying(true)}>
      <Banknote aria-hidden="true" />
      Record payment
    </BaseButton>
  );

  return (
    <PageBody>
      <PrintSheetStyle />
      <PageHeader
        title={account.shop.name}
        description={
          <>
            Bills and payments.{" "}
            <Link href={`${base}/customers/${shopId}`} className="underline">
              Shop details
            </Link>
          </>
        }
        crumbs={[{ label: "Shops", href: `${base}/customers` }]}
        actions={
          <>
            <BaseButton variant="secondary" onClick={() => window.print()}>
              <Printer aria-hidden="true" />
              Print statement
            </BaseButton>
            <ShowIf condition={canRecord && isPositive(account.due)}>
              {recordButton("max-lg:hidden")}
            </ShowIf>
          </>
        }
      />

      <Panel className="overflow-hidden" data-print="skip">
        <div className="bg-primary text-on-primary">
          <div className="flex flex-wrap items-end justify-between gap-5 px-6 pt-6">
            <div className="pb-4">
              <p className="font-semibold">{account.shop.name} owes now</p>
              <p className="text-display-xl">
                {formatMoney(account.due)}{" "}
                <span className="text-body-sm">
                  on{" "}
                  {plural(
                    account.bills.filter((bill) => isPositive(billOpen(bill))).length,
                    "order",
                  )}
                </span>
              </p>
            </div>
            <div className="flex items-end gap-4">
              <TruckMark
                first="fill-canvas"
                second="fill-ink"
                wheel="stroke-ink"
                className="w-28"
              />
              <ShopArt awning="text-primary-soft" className="w-24" />
            </div>
          </div>
          <div className="road h-4" />
        </div>
      </Panel>
      <NoResultFoundWrapper
        data={[
          ...account.bills,
          ...account.payments,
          ...(isPositive(account.openingDue) ? [account.openingDue] : []),
        ]}
        fallback={
          <Panel>
            <EmptyState
              title="Nothing bought yet."
              action={
                <BaseButton asChild>
                  <Link href={`${base}/sales-orders/new?customerId=${shopId}`}>
                    Make the first order
                  </Link>
                </BaseButton>
              }
            />
          </Panel>
        }
      >
        <div data-print="sheet" className="grid items-start gap-5 lg:grid-cols-3">
          <p className="hidden text-display-lg print:block lg:col-span-3">
            {account.shop.name}: bills and payments
          </p>
          <OwesNow account={account} contact={contact.data} className="lg:order-last" />
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-2">
            <LedgerBills
              base={base}
              bills={account.bills}
              payments={account.payments}
              onOpenPayment={(chosen) => {
                setPayment(chosen);
                setPaymentOpen(true);
              }}
            />
          </div>
        </div>
      </NoResultFoundWrapper>

      <ShowIf condition={canRecord && isPositive(account.due)}>
        <Panel
          data-print="skip"
          className="sticky bottom-16 z-10 flex p-3 shadow-float *:flex-1 lg:hidden"
        >
          {recordButton()}
        </Panel>
      </ShowIf>

      <PaymentDrawer
        base={base}
        shopName={account.shop.name}
        payment={payment}
        isOpen={isPaymentOpen}
        onClose={() => setPaymentOpen(false)}
      />
      <RecordPaymentModal shopId={shopId} isOpen={isPaying} onClose={() => setPaying(false)} />
    </PageBody>
  );
}

function LedgerSkeleton() {
  return (
    <PageBody aria-busy="true" aria-label="Loading bills and payments">
      <Skeleton className="h-28 w-full rounded-md" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Skeleton className="h-96 w-full rounded-md lg:col-span-2" />
        <Skeleton className="h-72 w-full rounded-md" />
      </div>
    </PageBody>
  );
}
