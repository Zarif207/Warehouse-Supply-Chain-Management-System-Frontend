"use client";

import { useState } from "react";
import { toast } from "sonner";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { useOrderCommand } from "../services/purchase-orders.service.hooks";

type TCancelOrderModalProps = {
  order: TPurchaseOrderDetail;
  isOpen: boolean;
  onClose: () => void;
};

export function CancelOrderModal(props: TCancelOrderModalProps) {
  const { order, isOpen, onClose } = props;

  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page id="ask" title={`Cancel ${order.poNumber}?`} size="sm">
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

  const cancel = async () => {
    setError("");
    try {
      await command.mutateAsync({ command: "cancel", reason: reason.trim() || undefined });
      toast.success(`${order.poNumber} is cancelled.`);
      close();
    } catch (failure) {
      setError(isApiError(failure) ? failure.message : "Nothing changed. Please try again.");
    }
  };

  return (
    <>
      <MultipageModal.Body>
        <p className="text-body-md text-muted">A cancelled order cannot be opened again.</p>
        <div className="flex flex-col gap-2">
          <Label htmlFor="cancel-reason" className="font-semibold text-ink">
            Reason <span className="font-normal text-muted">(optional)</span>
          </Label>
          <Textarea
            id="cancel-reason"
            value={reason}
            maxLength={500}
            onChange={(event) => setReason(event.target.value)}
          />
        </div>
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Keep it
        </BaseButton>
        <BaseButton variant="danger" onClick={cancel} isLoading={command.isPending}>
          Cancel order
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
