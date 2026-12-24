import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type TDeclineOrderDialogProps = {
  open: boolean;
  orderNumber: string;
  onDecline: (reason: string) => void;
  isSaving: boolean;
  onClose: () => void;
};

export function DeclineOrderDialog(props: TDeclineOrderDialogProps) {
  const { open, orderNumber, onDecline, isSaving, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Decline {orderNumber}</DialogTitle>
          <DialogDescription>
            The manager sees your reason. A declined order cannot be answered again.
          </DialogDescription>
        </DialogHeader>
        <DeclineForm onDecline={onDecline} isSaving={isSaving} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TDeclineFormProps = {
  onDecline: (reason: string) => void;
  isSaving: boolean;
  onCancel: () => void;
};

function DeclineForm(props: TDeclineFormProps) {
  const { onDecline, isSaving, onCancel } = props;
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reason.trim()) {
      setError("Write why you cannot deliver.");
      return;
    }
    onDecline(reason.trim());
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="portal-decline-reason">Reason</Label>
        <Textarea
          id="portal-decline-reason"
          value={reason}
          aria-invalid={error ? true : undefined}
          onChange={(event) => setReason(event.target.value)}
        />
        <FieldError>{error}</FieldError>
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          Decline order
        </Button>
      </DialogFooter>
    </form>
  );
}
