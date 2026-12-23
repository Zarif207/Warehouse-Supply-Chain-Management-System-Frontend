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

type TOrderReasonDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  saving: boolean;
  onConfirm: (reason: string) => void;
  onClose: () => void;
};

// Send back, cancel and close all need a reason, and the server writes it to the order history.
export function OrderReasonDialog(props: TOrderReasonDialogProps) {
  const { open, title, description, confirmLabel, saving, onConfirm, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <ReasonForm
          confirmLabel={confirmLabel}
          saving={saving}
          onConfirm={onConfirm}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TReasonFormProps = {
  confirmLabel: string;
  saving: boolean;
  onConfirm: (reason: string) => void;
  onCancel: () => void;
};

// Lives inside the dialog content, so it starts empty every time the dialog opens.
function ReasonForm(props: TReasonFormProps) {
  const { confirmLabel, saving, onConfirm, onCancel } = props;
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reason.trim()) {
      setError("Write a reason. It is saved in the order history.");
      return;
    }
    onConfirm(reason.trim());
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="po-reason">Reason</Label>
        <Textarea
          id="po-reason"
          placeholder="Write a short reason"
          value={reason}
          aria-invalid={error ? true : undefined}
          onChange={(event) => setReason(event.target.value)}
        />
        <FieldError>{error}</FieldError>
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Back
        </Button>
        <Button type="submit" disabled={saving}>
          {confirmLabel}
        </Button>
      </DialogFooter>
    </form>
  );
}
