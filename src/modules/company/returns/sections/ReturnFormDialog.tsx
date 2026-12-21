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
import {
  useSalesOrder,
  useSalesOrders,
} from "@/modules/company/sales-orders/services/sales-orders.service.hooks";
import {
  type TReturnFormValues,
  type TReturnReason,
  returnReasonLabels,
  returnReasons,
} from "../returns.types";

type TReturnFormDialogProps = {
  open: boolean;
  saving: boolean;
  serverErrors: Record<string, string>;
  onSave: (values: TReturnFormValues) => void;
  onClose: () => void;
};

// A return after delivery: the order must be one that left the warehouse.
const returnableStatuses = ["OUT_FOR_DELIVERY", "DELIVERED", "PARTLY_DELIVERED"];

export function ReturnFormDialog(props: TReturnFormDialogProps) {
  const { open, onClose, ...formProps } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record a return</DialogTitle>
          <DialogDescription>
            Use this when a shop sends goods back days after delivery. The pieces go to quarantine
            first, and the shop is credited for them.
          </DialogDescription>
        </DialogHeader>
        <ReturnForm {...formProps} onClose={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TReturnFormProps = Omit<TReturnFormDialogProps, "open">;

function ReturnForm(props: TReturnFormProps) {
  const { saving, serverErrors, onSave, onClose } = props;
  const [orderNumber, setOrderNumber] = useState("");
  const [choice, setChoice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState<TReturnReason>("DAMAGED");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const allErrors = { ...serverErrors, ...errors };

  // The typed number finds the order; only an exact match opens its lines.
  const needle = orderNumber.trim();
  const searchQuery = useSalesOrders({
    query: needle,
    warehouseId: "all",
    due: "all",
    rep: "all",
    status: "all",
  });
  const found = searchQuery.data?.pages
    .flatMap((page) => page.data)
    .find((item) => item.soNumber.toLowerCase() === needle.toLowerCase());
  const orderQuery = useSalesOrder(found?.id ?? "");
  const order = found ? orderQuery.data : undefined;

  // One choice per product and batch the shop received.
  const options = (order?.items ?? []).flatMap((line) =>
    line.reservations
      .filter((reservation) => reservation.batch)
      .map((reservation) => ({
        key: `${line.id}:${reservation.batch?.id}`,
        salesOrderItemId: line.id,
        batchId: reservation.batch?.id ?? "",
        label: `${line.product.name} · batch ${reservation.batch?.batchNumber} · ${reservation.pickedQuantity} sent`,
        max: reservation.pickedQuantity,
      })),
  );
  const chosen = options.find((item) => item.key === choice);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!order) next.order = needle ? "No order has this number." : "Enter the order number.";
    else if (!returnableStatuses.includes(order.status)) {
      next.order = "This order has not left the warehouse yet.";
    }
    if (order && !chosen) next.product = "Choose the product and batch that came back.";
    if (!isWholeNumberAtLeast(quantity, 1)) next.quantity = "Enter a whole number, at least 1.";
    else if (chosen && Number(quantity) > chosen.max) {
      next.quantity = `The shop received only ${chosen.max} pieces.`;
    }
    setErrors(next);
    if (Object.keys(next).length > 0 || !order || !chosen) return;

    onSave({
      salesOrderId: order.id,
      lines: [
        {
          salesOrderItemId: chosen.salesOrderItemId,
          batchId: chosen.batchId,
          quantity: Number(quantity),
          reason,
        },
      ],
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="return-order">Order number</Label>
        <Input
          id="return-order"
          placeholder="SO-5531"
          value={orderNumber}
          aria-invalid={allErrors.order ? true : undefined}
          onChange={(event) => {
            setOrderNumber(event.target.value);
            setChoice("");
          }}
        />
        <FieldError>{allErrors.order}</FieldError>
        {order && <p className="text-body-sm text-muted">{order.shop.name}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="return-product">Product and batch</Label>
        <Select
          id="return-product"
          value={choice}
          aria-invalid={allErrors.product ? true : undefined}
          onChange={(event) => setChoice(event.target.value)}
        >
          <option value="">Choose a product</option>
          {options.map((item) => (
            <option key={item.key} value={item.key}>
              {item.label}
            </option>
          ))}
        </Select>
        <FieldError>{allErrors.product}</FieldError>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="return-quantity">Pieces returned</Label>
          <Input
            id="return-quantity"
            inputMode="numeric"
            value={quantity}
            aria-invalid={allErrors.quantity ? true : undefined}
            onChange={(event) => setQuantity(event.target.value)}
          />
          <FieldError>{allErrors.quantity}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="return-reason">Reason</Label>
          <Select
            id="return-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value as TReturnReason)}
          >
            {returnReasons.map((item) => (
              <option key={item} value={item}>
                {returnReasonLabels[item]}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Save return
        </Button>
      </DialogFooter>
    </form>
  );
}
