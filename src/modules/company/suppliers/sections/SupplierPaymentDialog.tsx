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
import { formatBdt } from "@/lib/formatNumber";
import { isWholeNumberAtLeast } from "@/lib/validation";
import {
  type TPaymentMethod,
  type TSupplierPaymentValues,
  paymentMethods,
} from "../suppliers.types";

type TSupplierPaymentDialogProps = {
  open: boolean;
  supplierName: string;
  // BDT the company still owes. A payment cannot be more than this.
  due: number;
  today: string;
  onSave: (values: TSupplierPaymentValues) => void;
  onClose: () => void;
};

export function SupplierPaymentDialog(props: TSupplierPaymentDialogProps) {
  const { open, supplierName, due, today, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record payment</DialogTitle>
          <DialogDescription>
            {supplierName} · due {formatBdt(due)}. The money itself is paid outside StockFlow. A
            saved payment cannot be edited, so check the amount.
          </DialogDescription>
        </DialogHeader>
        <PaymentForm due={due} today={today} onSave={onSave} onClose={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TPaymentFormProps = Pick<TSupplierPaymentDialogProps, "due" | "today" | "onSave" | "onClose">;

function PaymentForm(props: TPaymentFormProps) {
  const { due, today, onSave, onClose } = props;
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today);
  const [method, setMethod] = useState<TPaymentMethod>("Bank transfer");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!isWholeNumberAtLeast(amount, 1)) next.amount = "Enter the amount paid, at least 1.";
    else if (Number(amount) > due) next.amount = `You owe only ${formatBdt(due)}.`;
    if (!date || date > today) next.date = "Pick today or an earlier date.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({ date, amount: Number(amount), method, note: note.trim() });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="supplier-payment-amount">Amount (BDT)</Label>
          <Input
            id="supplier-payment-amount"
            inputMode="numeric"
            value={amount}
            aria-invalid={errors.amount ? true : undefined}
            onChange={(event) => setAmount(event.target.value)}
          />
          <FieldError>{errors.amount}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="supplier-payment-date">Date</Label>
          <Input
            id="supplier-payment-date"
            type="date"
            max={today}
            value={date}
            aria-invalid={errors.date ? true : undefined}
            onChange={(event) => setDate(event.target.value)}
          />
          <FieldError>{errors.date}</FieldError>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="supplier-payment-method">Method</Label>
        <Select
          id="supplier-payment-method"
          value={method}
          onChange={(event) => setMethod(event.target.value as TPaymentMethod)}
        >
          {paymentMethods.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="supplier-payment-note">Note (optional)</Label>
        <Input
          id="supplier-payment-note"
          placeholder="For example a bank transaction ID"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">Save payment</Button>
      </DialogFooter>
    </form>
  );
}
