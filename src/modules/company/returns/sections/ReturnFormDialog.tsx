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
import { isWholeNumberAtLeast } from "@/lib/validation";
import { demoSalesOrders } from "@/modules/company/sales-orders/sales-orders.demo";
import { type TReturnFormValues, type TReturnReason, returnReasons } from "../returns.types";

type TReturnFormDialogProps = {
  open: boolean;
  onSave: (values: TReturnFormValues) => void;
  onClose: () => void;
};

// A return after delivery: the order must be one that left the warehouse.
const returnableStatuses = ["out_for_delivery", "delivered", "partly_delivered"];

export function ReturnFormDialog(props: TReturnFormDialogProps) {
  const { open, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record a return</DialogTitle>
          <DialogDescription>
            Use this when a shop sends goods back days after delivery. The pieces go to quarantine
            first.
          </DialogDescription>
        </DialogHeader>
        <ReturnForm onSave={onSave} onClose={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TReturnFormProps = {
  onSave: (values: TReturnFormValues) => void;
  onClose: () => void;
};

function ReturnForm(props: TReturnFormProps) {
  const { onSave, onClose } = props;
  const [orderNumber, setOrderNumber] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState<TReturnReason>("Damaged");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const order = demoSalesOrders.find(
    (item) => item.number.toLowerCase() === orderNumber.trim().toLowerCase(),
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    const orderLine = order?.lines.find((line) => line.productName === productName);

    if (!order) next.order = "No order has this number.";
    else if (!returnableStatuses.includes(order.status)) {
      next.order = "This order has not left the warehouse yet.";
    }
    if (order && !orderLine) next.product = "This product is not on the order.";
    if (!isWholeNumberAtLeast(quantity, 1)) next.quantity = "Enter a whole number, at least 1.";
    else if (orderLine && Number(quantity) > orderLine.quantity) {
      next.quantity = `The shop received only ${orderLine.quantity} pieces.`;
    }
    setErrors(next);
    if (Object.keys(next).length > 0 || !order) return;

    onSave({
      shopName: order.shopName,
      orderNumber: order.number,
      productName,
      quantity: Number(quantity),
      reason,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="return-order">Order number</Label>
        <Input
          id="return-order"
          placeholder="SO-5516"
          value={orderNumber}
          aria-invalid={errors.order ? true : undefined}
          onChange={(event) => setOrderNumber(event.target.value)}
        />
        <FieldError>{errors.order}</FieldError>
        {order && <p className="text-body-sm text-muted">{order.shopName}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="return-product">Product</Label>
        <Select
          id="return-product"
          value={productName}
          aria-invalid={errors.product ? true : undefined}
          onChange={(event) => setProductName(event.target.value)}
        >
          <option value="">Choose a product</option>
          {(order?.lines ?? []).map((line) => (
            <option key={line.id} value={line.productName}>
              {line.productName} · {line.quantity} on the order
            </option>
          ))}
        </Select>
        <FieldError>{errors.product}</FieldError>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="return-quantity">Pieces returned</Label>
          <Input
            id="return-quantity"
            inputMode="numeric"
            value={quantity}
            aria-invalid={errors.quantity ? true : undefined}
            onChange={(event) => setQuantity(event.target.value)}
          />
          <FieldError>{errors.quantity}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="return-reason">Reason</Label>
          <Select
            id="return-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value as TReturnReason)}
          >
            {returnReasons.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
        </div>
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">Save return</Button>
      </DialogFooter>
    </form>
  );
}
