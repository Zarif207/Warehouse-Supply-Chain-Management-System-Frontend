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
import { compareMoney, formatMoney } from "@/lib/money";
import { isNumberAtLeast } from "@/lib/validation";
import {
  type TPaymentMethod,
  type TSupplierPaymentValues,
  paymentMethodLabels,
  paymentMethods,
} from "../suppliers.types";

type TSupplierPaymentDialogProps = {
  open: boolean;
  supplierName: string;
  // BDT the company still owes. A payment cannot be more than this.
  due: string;
  saving: boolean;
  // Field messages from the backend (422), keyed like the form fields.
  serverErrors: Record<string, string>;
  // The key is made once for each open dialog; a retry of the same payment sends the same key.
  onSave: (values: TSupplierPaymentValues, idempotencyKey: string) => void;
  onClose: () => void;
};

export function SupplierPaymentDialog(props: TSupplierPaymentDialogProps) {
  const { open, supplierName, due, saving, serverErrors, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record payment</DialogTitle>
          <DialogDescription>
            {supplierName} · due {formatMoney(due)}. The money itself is paid outside StockFlow. A
            saved payment cannot be edited, so check the amount.
          </DialogDescription>
        </DialogHeader>
        <PaymentForm
          due={due}
          saving={saving}
          serverErrors={serverErrors}
          onSave={onSave}
          onClose={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TPaymentFormProps = Pick<
  TSupplierPaymentDialogProps,
  "due" | "saving" | "serverErrors" | "onSave" | "onClose"
>;

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function PaymentForm(props: TPaymentFormProps) {
  const { due, saving, serverErrors, onSave, onClose } = props;
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today);
  const [method, setMethod] = useState<TPaymentMethod>("BANK_TRANSFER");
  const [reference, setReference] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!isNumberAtLeast(amount, 1)) next.amount = "Enter the amount paid, at least 1.";
    else if (compareMoney(Number(amount).toFixed(2), due) > 0) {
      next.amount = `You owe only ${formatMoney(due)}.`;
    }
    if (!date || date > today) next.date = "Pick today or an earlier date.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave(
      { amount: Number(amount).toFixed(2), method, paidOn: date, reference: reference.trim() },
      idempotencyKey,
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="supplier-payment-amount">Amount (BDT)</Label>
          <Input
            id="supplier-payment-amount"
            inputMode="decimal"
            value={amount}
            aria-invalid={errors.amount || serverErrors.amount ? true : undefined}
            onChange={(event) => setAmount(event.target.value)}
          />
          <FieldError>{errors.amount ?? serverErrors.amount}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="supplier-payment-date">Date</Label>
          <Input
            id="supplier-payment-date"
            type="date"
            max={today}
            value={date}
            aria-invalid={errors.date || serverErrors.paidOn ? true : undefined}
            onChange={(event) => setDate(event.target.value)}
          />
          <FieldError>{errors.date ?? serverErrors.paidOn}</FieldError>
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
            <option key={item} value={item}>
              {paymentMethodLabels[item]}
            </option>
          ))}
        </Select>
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="supplier-payment-reference">Reference (optional)</Label>
        <Input
          id="supplier-payment-reference"
          placeholder="For example a bank transaction ID"
          value={reference}
          onChange={(event) => setReference(event.target.value)}
        />
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Save payment
        </Button>
      </DialogFooter>
    </form>
  );
}
