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

type TDeliveryDateDialogProps = {
  open: boolean;
  // "accept" answers a new order; "change" moves the date of an accepted one.
  mode: "accept" | "change";
  orderNumber: string;
  currentDate: string;
  today: string;
  onSave: (date: string) => void;
  isSaving: boolean;
  onClose: () => void;
};

export function DeliveryDateDialog(props: TDeliveryDateDialogProps) {
  const { open, mode, orderNumber, currentDate, today, onSave, isSaving, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {mode === "accept"
              ? `Accept ${orderNumber}`
              : `Change the delivery date of ${orderNumber}`}
          </DialogTitle>
          <DialogDescription>
            {mode === "accept"
              ? "Give the date you will deliver. The manager is told when you accept."
              : "The manager is told about the new date."}
          </DialogDescription>
        </DialogHeader>
        <DateForm
          mode={mode}
          currentDate={currentDate}
          today={today}
          onSave={onSave}
          isSaving={isSaving}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TDateFormProps = Pick<
  TDeliveryDateDialogProps,
  "mode" | "currentDate" | "today" | "onSave" | "isSaving"
> & {
  onCancel: () => void;
};

function DateForm(props: TDateFormProps) {
  const { mode, currentDate, today, onSave, isSaving, onCancel } = props;
  const [date, setDate] = useState(currentDate >= today ? currentDate : "");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date) return setError("Pick the date you will deliver.");
    if (date < today) return setError("Pick today or a later date.");
    onSave(date);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="portal-delivery-date">Delivery date</Label>
        <Input
          id="portal-delivery-date"
          type="date"
          min={today}
          value={date}
          aria-invalid={error ? true : undefined}
          onChange={(event) => setDate(event.target.value)}
        />
        <FieldError>{error}</FieldError>
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {mode === "accept" ? "Accept order" : "Save date"}
        </Button>
      </DialogFooter>
    </form>
  );
}
