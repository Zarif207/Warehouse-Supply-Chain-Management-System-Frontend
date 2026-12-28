import { useState, type FormEvent } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSetBatchBlocked } from "@/modules/company/inventory/services/inventory.service.hooks";

type TTarget = { batchId: string; batchNumber: string; blocked: boolean };
export function BatchBlockDialog({
  target,
  onClose,
}: {
  target: TTarget | null;
  onClose: () => void;
}) {
  if (!target) return null;
  return (
    <MultipageModal open onOpenChange={(open) => !open && onClose()} initialPageId="reason">
      <MultipageModal.Page
        id="reason"
        title={`${target.blocked ? "Block" : "Unblock"} batch ${target.batchNumber}?`}
        description={
          target.blocked
            ? "A blocked batch cannot be picked or sold. Its pieces stay on the shelf."
            : "The batch can be picked and sold again, subject to expiry."
        }
      >
        <ReasonForm target={target} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function ReasonForm({ target }: { target: TTarget }) {
  const { goTo, requestClose } = useMultipageModalSelector();
  const mutation = useSetBatchBlocked();
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reason.trim()) {
      setError("Write the reason. It is saved in the audit record.");
      return;
    }
    mutation.mutate(
      { batchId: target.batchId, blocked: target.blocked, reason: reason.trim() },
      {
        onSuccess: () =>
          goTo(MODAL_KEYS.success, {
            title: target.blocked ? "Batch blocked" : "Batch unblocked",
            message: target.batchNumber,
          }),
        onError: (e) => setError(e.message),
      },
    );
  }
  return (
    <form onSubmit={submit}>
      <MultipageModal.Body>
        <Label htmlFor="batch-reason">Reason</Label>
        <Textarea
          placeholder="Damaged cartons found on the shelf"
          id="batch-reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
        <FieldError>{error}</FieldError>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={mutation.isPending}>
          {target.blocked ? "Block batch" : "Unblock batch"}
        </BaseButton>
      </MultipageModal.Footer>
    </form>
  );
}
