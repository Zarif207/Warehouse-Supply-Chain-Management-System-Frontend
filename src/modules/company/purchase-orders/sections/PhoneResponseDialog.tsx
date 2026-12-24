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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { TPhoneResponse } from "../purchase-orders.types";

type TPhoneResponseDialogProps = {
  open: boolean;
  supplierName: string;
  saving: boolean;
  onSave: (response: TPhoneResponse) => void;
  onClose: () => void;
};

// F8: a supplier who has no portal login answers by phone, and the manager records the answer.
export function PhoneResponseDialog(props: TPhoneResponseDialogProps) {
  const { open, supplierName, saving, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Record phone answer</DialogTitle>
          <DialogDescription>
            What did {supplierName} say about this order? The order history shows that you recorded
            it.
          </DialogDescription>
        </DialogHeader>
        <PhoneResponseForm saving={saving} onSave={onSave} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TPhoneResponseFormProps = {
  saving: boolean;
  onSave: (response: TPhoneResponse) => void;
  onCancel: () => void;
};

function PhoneResponseForm(props: TPhoneResponseFormProps) {
  const { saving, onSave, onCancel } = props;
  const [answer, setAnswer] = useState<"accepted" | "declined">("accepted");
  const [promisedOn, setPromisedOn] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (answer === "accepted") {
      if (!promisedOn) {
        setError("Enter the date the supplier promised.");
        return;
      }
      onSave({ accepted: true, promisedDeliveryDate: promisedOn });
      return;
    }
    if (!reason.trim()) {
      setError("Write why the supplier declined.");
      return;
    }
    onSave({ accepted: false, reason: reason.trim() });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="po-phone-answer">Answer</Label>
        <Select
          id="po-phone-answer"
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value as "accepted" | "declined");
            setError("");
          }}
        >
          <option value="accepted">Accepted the order</option>
          <option value="declined">Declined the order</option>
        </Select>
      </div>
      {answer === "accepted" ? (
        <div className="flex flex-col gap-1">
          <Label htmlFor="po-phone-date">Promised delivery date</Label>
          <Input
            id="po-phone-date"
            type="date"
            value={promisedOn}
            aria-invalid={error ? true : undefined}
            onChange={(event) => setPromisedOn(event.target.value)}
          />
          <FieldError>{error}</FieldError>
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          <Label htmlFor="po-phone-reason">Reason</Label>
          <Textarea
            id="po-phone-reason"
            value={reason}
            aria-invalid={error ? true : undefined}
            onChange={(event) => setReason(event.target.value)}
          />
          <FieldError>{error}</FieldError>
        </div>
      )}
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Save answer
        </Button>
      </DialogFooter>
    </form>
  );
}
