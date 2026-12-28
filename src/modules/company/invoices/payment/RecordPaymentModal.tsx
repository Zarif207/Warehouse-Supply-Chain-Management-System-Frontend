"use client";

import { ErrorState } from "@/components/ErrorState";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { successErrorModalPages } from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useCanRecordPayment, useShopAccount } from "../services/invoices.service.hooks";
import { PaymentForm } from "./PaymentForm";

type TRecordPaymentModalProps = {
  shopId: string;
  // The order whose money is taken first, such as the invoice the button was pressed on.
  salesOrderId?: string;
  // Names that order and its invoice under the title.
  description?: string;
  isOpen: boolean;
  onClose: () => void;
};

export function RecordPaymentModal(props: TRecordPaymentModalProps) {
  const { shopId, salesOrderId, description, isOpen, onClose } = props;
  const { data } = useShopAccount(shopId, isOpen);

  return (
    <MultipageModal
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      initialPageId="payment"
    >
      <MultipageModal.Page
        id="payment"
        size="lg"
        title={data ? `Payment from ${data.shop.name}` : "Record payment"}
        description={description}
      >
        <PaymentPage shopId={shopId} salesOrderId={salesOrderId} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function PaymentPage(props: { shopId: string; salesOrderId?: string }) {
  const { shopId, salesOrderId } = props;
  const query = useShopAccount(shopId);

  const canRecord = useCanRecordPayment(shopId);

  if (query.data && !canRecord)
    return (
      <MultipageModal.Body>
        <p role="status" className="py-6 text-center text-muted">
          You cannot record a payment for this shop.
        </p>
      </MultipageModal.Body>
    );
  if (query.data) return <PaymentForm account={query.data} salesOrderId={salesOrderId} />;

  const kind = isApiError(query.error) ? query.error.kind : "";
  return (
    <MultipageModal.Body>
      {kind === "forbidden" || kind === "not-found" ? (
        <p role="alert" className="py-8 text-center text-body-sm text-muted">
          You cannot record a payment for this shop.
        </p>
      ) : query.error ? (
        <ErrorState error={query.error} onRetry={() => query.refetch()} />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2" aria-busy="true" aria-label="Loading the shop">
          <Skeleton className="h-72 w-full" />
          <Skeleton className="h-72 w-full" />
        </div>
      )}
    </MultipageModal.Body>
  );
}
