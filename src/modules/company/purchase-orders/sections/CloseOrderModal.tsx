"use client";

import { Info } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { getOrderOwed, getOrderTotals } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { useOrderCommand } from "../services/purchase-orders.service.hooks";
import { ArrivalBar } from "./ArrivalBar";

type TCloseOrderModalProps = {
  order: TPurchaseOrderDetail;
  isOpen: boolean;
  onClose: () => void;
};

export function CloseOrderModal(props: TCloseOrderModalProps) {
  const { order, isOpen, onClose } = props;
  const { outstanding } = getOrderTotals(order);

  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page id="ask" title={`Stop waiting for ${formatCount(outstanding)} pieces?`}>
        <AskPage order={order} />
      </MultipageModal.Page>
    </MultipageModal>
  );
}

function AskPage(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;
  const { close } = useMultipageModalSelector();
  const command = useOrderCommand(order.id);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const totals = getOrderTotals(order);
  const rows = [
    ["You keep", `${formatCount(totals.good)} pieces`],
    ["You pay", formatMoney(getOrderOwed(order))],
    [`${order.supplier.name} sees`, "The order is closed"],
  ];

  const stop = async () => {
    setError("");
    try {
      await command.mutateAsync({ command: "close", reason: reason.trim() || undefined });
      toast.success(`${order.poNumber} is closed.`);
      close();
    } catch (failure) {
      setError(isApiError(failure) ? failure.message : "Nothing changed. Please try again.");
    }
  };

  return (
    <>
      <MultipageModal.Body>
        <ArrivalBar {...totals} />
        <dl className="flex flex-col gap-3 rounded-md bg-surface-soft p-5 text-body-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4">
              <dt className="text-muted">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-2">
          <Label htmlFor="close-reason" className="font-semibold text-ink">
            Reason <span className="font-normal text-muted">(optional)</span>
          </Label>
          <Textarea
            id="close-reason"
            value={reason}
            maxLength={500}
            onChange={(event) => setReason(event.target.value)}
          />
        </div>
        <p className="flex gap-3 text-body-sm text-muted">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            A closed order cannot be opened again.
            <ShowIf condition={totals.damaged > 0}>
              {" "}
              The {formatCount(totals.damaged)} broken pieces stay in quarantine until you send them
              back.
            </ShowIf>
          </span>
        </p>
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Keep waiting
        </BaseButton>
        <BaseButton onClick={stop} isLoading={command.isPending}>
          Close the order
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
