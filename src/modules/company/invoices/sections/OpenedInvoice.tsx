"use client";

import { Banknote, Printer, ZoomIn } from "lucide-react";
import { useState, type ReactNode } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { NotFoundState } from "@/components/NotFoundState";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import type { TInvoiceDetail } from "../invoices.types";
import { isDelivered, isPositive, moneyState, openAmount } from "../money";
import { RecordPaymentModal } from "../payment/RecordPaymentModal";
import {
  useCanRecordPayment,
  useInvoice,
  useOrderMoney,
  useShopAccount,
} from "../services/invoices.service.hooks";
import { MoneyHistory, StillToPay } from "./InvoiceMoney";
import { InvoicePaper } from "./InvoicePaper";

type TOpenedInvoiceProps = {
  base: string;
  invoiceId: string;
  startPaying: boolean;
};

export function OpenedInvoice(props: TOpenedInvoiceProps) {
  const { base, invoiceId, startPaying } = props;
  const query = useInvoice(invoiceId);

  if (query.data) {
    return <InvoiceView base={base} invoice={query.data} startPaying={startPaying} />;
  }
  if (!query.error) return <OpenedInvoiceSkeleton />;

  const kind = isApiError(query.error) ? query.error.kind : "";
  return (
    <Panel>
      {kind === "not-found" ? (
        <NotFoundState
          backHref={`${base}/invoices`}
          backLabel="All invoices"
          title="This invoice does not exist"
        />
      ) : kind === "forbidden" ? (
        <AccessDenied
          backHref={`${base}/invoices`}
          backLabel="All invoices"
          message="You cannot open this invoice."
        />
      ) : (
        <ErrorState error={query.error} onRetry={() => query.refetch()} />
      )}
    </Panel>
  );
}

function InvoiceView(props: { base: string; invoice: TInvoiceDetail; startPaying: boolean }) {
  const { base, invoice, startPaying } = props;
  const [isPaying, setPaying] = useState(startPaying);
  const orderQuery = useOrderMoney(invoice.salesOrder.id);
  const order = orderQuery.data;
  const account = useShopAccount(order?.shop.id ?? "");
  const mayRecord = useCanRecordPayment(order?.shop.id ?? "");

  const orderHref = `${base}/sales-orders/${invoice.salesOrder.id}`;
  const currentId = order?.invoices.find((item) => item.isCurrent)?.id;
  const canRecord =
    mayRecord &&
    order !== undefined &&
    isDelivered(order.status) &&
    isPositive(openAmount(order.totalAmount, order.amountPaid));
  const payer = order?.shop.contactPerson?.split(" ")[0] ?? invoice.shopName;
  const state = order ? moneyState(order) : null;

  const paper = <InvoicePaper invoice={invoice} order={order} payments={account.data?.payments} />;
  const recordButton = (
    <BaseButton onClick={() => setPaying(true)}>
      <Banknote aria-hidden="true" />
      Record payment
    </BaseButton>
  );

  return (
    <>
      <PageHeader
        title={invoice.invoiceNumber}
        crumbs={[{ label: "Invoices", href: `${base}/invoices` }]}
        badge={state ? <StatusPill tone={state.tone}>{state.label}</StatusPill> : undefined}
        description={
          <>
            {order ? (
              <Link href={`${base}/customers/${order.shop.id}`} className="underline">
                {invoice.shopName}
              </Link>
            ) : (
              invoice.shopName
            )}
            , order{" "}
            <Link href={orderHref} className="underline">
              {invoice.salesOrder.soNumber}
            </Link>
          </>
        }
        actions={
          <BaseButton variant="secondary" onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            Print or save as PDF
          </BaseButton>
        }
      />

      <ShowIf condition={!invoice.isCurrent}>
        <Panel className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <p className="text-body-sm">
            This is version {invoice.revisionNo}, replaced by a newer one.
            {invoice.revisionReason ? ` ${invoice.revisionReason}` : ""}
          </p>
          <ShowIf condition={currentId !== undefined}>
            <BaseButton asChild variant="secondary" size="sm">
              <Link href={`${base}/invoices/${currentId}`}>Open the current one</Link>
            </BaseButton>
          </ShowIf>
        </Panel>
      </ShowIf>

      <div className="grid items-start gap-5 xl:grid-cols-5">
        <div className="flex min-w-0 flex-col gap-5 xl:col-span-3">
          {order ? (
            <>
              <StillToPay invoice={invoice} order={order} />
              <MoneyHistory
                invoice={invoice}
                order={order}
                payments={account.data?.payments}
                error={account.data ? null : account.error}
                onRetry={() => account.refetch()}
              />
              <ShowIf condition={canRecord}>
                <Panel className="hidden flex-wrap items-center justify-between gap-4 p-5 sm:p-6 lg:flex">
                  <div>
                    <p className="text-title-md">Did {payer} pay?</p>
                    <p className="text-body-sm text-muted">
                      Write it down here, then this invoice closes itself
                    </p>
                  </div>
                  {recordButton}
                </Panel>
              </ShowIf>
            </>
          ) : orderQuery.error ? (
            <Panel>
              <ErrorState
                error={orderQuery.error}
                message="We could not load where the money of this invoice stands."
                onRetry={() => orderQuery.refetch()}
              />
            </Panel>
          ) : (
            <MoneySkeleton />
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-3 xl:col-span-2">
          <Panel data-print="sheet" className="overflow-hidden">
            {paper}
          </Panel>
          <FullSizePaper invoice={invoice}>{paper}</FullSizePaper>
        </div>
      </div>

      <ShowIf condition={canRecord}>
        <Panel
          data-print="skip"
          className="sticky bottom-16 z-10 flex p-3 shadow-float *:flex-1 md:bottom-0 lg:hidden"
        >
          {recordButton}
        </Panel>
      </ShowIf>

      {order ? (
        <RecordPaymentModal
          shopId={order.shop.id}
          salesOrderId={order.id}
          isOpen={isPaying}
          onClose={() => setPaying(false)}
        />
      ) : null}
    </>
  );
}

function FullSizePaper(props: { invoice: TInvoiceDetail; children: ReactNode }) {
  const { invoice, children } = props;
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <BaseButton
        variant="ghost"
        size="sm"
        className="self-center"
        data-print="skip"
        onClick={() => setOpen(true)}
      >
        <ZoomIn aria-hidden="true" />
        Open in full size
      </BaseButton>
      <MultipageModal open={isOpen} onOpenChange={setOpen} initialPageId="paper">
        <MultipageModal.Page id="paper" title={`Invoice ${invoice.invoiceNumber}`} size="lg">
          <MultipageModal.Body className="px-1 py-2 sm:px-4">{children}</MultipageModal.Body>
        </MultipageModal.Page>
      </MultipageModal>
    </>
  );
}

function MoneySkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the money">
      <Skeleton className="h-44 w-full rounded-md" />
      <Skeleton className="h-72 w-full rounded-md" />
    </div>
  );
}

export function OpenedInvoiceSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the invoice">
      <Skeleton className="h-28 w-full rounded-md" />
      <MoneySkeleton />
    </div>
  );
}
