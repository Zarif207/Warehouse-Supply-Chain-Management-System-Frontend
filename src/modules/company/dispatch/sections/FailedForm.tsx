import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { failureReasonLabels } from "../dispatch-status";
import { failureReasons, type TDelivery, type TFailureReason } from "../dispatch.types";
import { useFailDelivery, useReturnDelivery } from "../services/dispatch.service.hooks";

type TFailedFormProps = {
  delivery: TDelivery;
  onBack: () => void;
};

export function FailedForm(props: TFailedFormProps) {
  const { delivery, onBack } = props;
  const [reason, setReason] = useState<TFailureReason | "">("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const fail = useFailDelivery(delivery.id);
  const toQuarantine = useReturnDelivery(delivery.id);

  const submit = async (backToQuarantine: boolean) => {
    if (!reason) {
      setError("Choose why the delivery failed.");
      return;
    }
    try {
      await fail.mutateAsync({ reason, note: note.trim() });
      if (backToQuarantine) await toQuarantine.mutateAsync();
      toast.warning(`${delivery.salesOrder.soNumber}: delivery failed`, {
        description: backToQuarantine
          ? "The goods go back to quarantine."
          : "The order is back in the packed list, so you can try again.",
      });
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not save the failure.");
    }
  };

  const busy = fail.isPending || toQuarantine.isPending;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Label htmlFor={`fail-${delivery.id}`}>Why did it fail?</Label>
        <Select
          id={`fail-${delivery.id}`}
          value={reason}
          aria-invalid={error ? true : undefined}
          onChange={(event) => setReason(event.target.value as TFailureReason)}
        >
          <option value="">Choose a reason</option>
          {failureReasons.map((entry) => (
            <option key={entry} value={entry}>
              {failureReasonLabels[entry]}
            </option>
          ))}
        </Select>
        <FieldError>{error}</FieldError>
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor={`fail-note-${delivery.id}`}>Note (optional)</Label>
        <Input
          id={`fail-note-${delivery.id}`}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button disabled={busy} onClick={() => submit(false)}>
          Try again later
        </Button>
        <Button variant="secondary" disabled={busy} onClick={() => submit(true)}>
          Bring back to quarantine
        </Button>
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
      </div>
    </div>
  );
}
