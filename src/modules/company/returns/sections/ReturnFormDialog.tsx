import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { useCreateReturn } from "../services/returns.service.hooks";
import { toFieldErrors } from "@/lib/apiError";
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

// A return after delivery: the order must be one that left the warehouse.
const returnableStatuses = ["OUT_FOR_DELIVERY", "DELIVERED", "PARTLY_DELIVERED"];

export function ReturnFormDialog({ onClose }: { onClose: () => void }) {
  return (
    <MultipageModal open onOpenChange={(next) => !next && onClose()} initialPageId="record">
      <MultipageModal.Page
        id="record"
        size="lg"
        title="Record a return"
        description="The pieces go to quarantine"
      >
        <RecordContainer />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function RecordContainer() {
  const create = useCreateReturn();
  const { goTo, requestClose } = useMultipageModalSelector();
  const [errors, setErrors] = useState<Record<string, string>>({});
  return (
    <ReturnForm
      saving={create.isPending}
      serverErrors={errors}
      onClose={requestClose}
      onSave={(values) => {
        setErrors({});
        create.mutate(values, {
          onSuccess: () =>
            goTo(MODAL_KEYS.success, {
              title: "Return recorded",
              message: "The pieces are in quarantine. A manager decides what happens to them.",
              artwork: (
                <div className="rounded-md p-4 text-left shadow-card">
                  Pieces returned:{" "}
                  <strong>{values.lines.reduce((n, l) => n + l.quantity, 0)}</strong>
                </div>
              ),
            }),
          onError: (error) => {
            const fields = toFieldErrors(error);
            setErrors(Object.keys(fields).length ? fields : { form: error.message });
          },
        });
      }}
    />
  );
}

type TReturnFormProps = {
  saving: boolean;
  serverErrors: Record<string, string>;
  onSave: (values: TReturnFormValues) => void;
  onClose: () => void;
};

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
    <form onSubmit={handleSubmit} noValidate>
      <MultipageModal.Body>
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
        <div className="grid gap-4">
          <div className="flex flex-col gap-1">
            <Label htmlFor="return-quantity">Pieces returned</Label>
            <Input
              placeholder="0"
              id="return-quantity"
              inputMode="numeric"
              value={quantity}
              aria-invalid={allErrors.quantity ? true : undefined}
              onChange={(event) => setQuantity(event.target.value)}
            />
            <FieldError>{allErrors.quantity}</FieldError>
          </div>
          <div className="flex flex-col gap-1">
            <Label>Reason</Label>
            <div role="group" aria-label="Reason" className="flex flex-wrap gap-2">
              {returnReasons.map((item) => (
                <Button
                  key={item}
                  type="button"
                  size="sm"
                  variant={reason === item ? "primary" : "secondary"}
                  aria-pressed={reason === item}
                  onClick={() => setReason(item)}
                >
                  {returnReasonLabels[item]}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <FieldError>{allErrors.form}</FieldError>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Record return
        </Button>
      </MultipageModal.Footer>
    </form>
  );
}
