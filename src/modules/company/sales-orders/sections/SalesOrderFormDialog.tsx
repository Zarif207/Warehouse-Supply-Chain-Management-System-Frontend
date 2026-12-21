import { Plus, Trash2 } from "lucide-react";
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
import { formatCount } from "@/lib/formatNumber";
import { addMoney, formatMoney, multiplyMoney } from "@/lib/money";
import { isWholeNumberAtLeast } from "@/lib/validation";
import type { TSalesOrderFormValues } from "../sales-orders.types";
import { useSalesOrderOptions } from "../useSalesOrderOptions";

type TSalesOrderFormDialogProps = {
  open: boolean;
  saving: boolean;
  serverErrors: Record<string, string>;
  // Warehouses a sales rep may ship from, or null when any warehouse can be picked.
  lockedWarehouses: { id: string; name: string; code: string }[] | null;
  // Only a manager or the owner sets a discount or a price different from the product's (F2).
  canPriceOverride: boolean;
  onSave: (values: TSalesOrderFormValues) => void;
  onClose: () => void;
};

export function SalesOrderFormDialog(props: TSalesOrderFormDialogProps) {
  const { open, onClose, ...formProps } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>New sales order</DialogTitle>
          <DialogDescription>
            The order is saved as Pending. Nothing is reserved until a manager or the owner confirms
            it.
          </DialogDescription>
        </DialogHeader>
        <SalesOrderForm {...formProps} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TLineDraft = { key: number; productId: string; quantity: string; price: string };

type TDraft = {
  shopId: string;
  warehouseId: string;
  requestedDeliveryDate: string;
  discountType: "" | "PERCENT" | "AMOUNT";
  discountValue: string;
  lines: TLineDraft[];
};

type TErrors = Record<string, string>;

type TSalesOrderFormProps = Omit<TSalesOrderFormDialogProps, "open" | "onClose"> & {
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function SalesOrderForm(props: TSalesOrderFormProps) {
  const { saving, serverErrors, lockedWarehouses, canPriceOverride, onSave, onCancel } = props;
  const options = useSalesOrderOptions();
  const [draft, setDraft] = useState<TDraft>(() => ({
    shopId: "",
    warehouseId: "",
    requestedDeliveryDate: "",
    discountType: "",
    discountValue: "",
    lines: [{ key: 1, productId: "", quantity: "", price: "" }],
  }));
  const [errors, setErrors] = useState<TErrors>({});
  const allErrors = { ...serverErrors, ...errors };

  const shop = options.shops.find((item) => item.id === draft.shopId);
  // A sales rep ships from the shop's home warehouse; it cannot be changed (F10).
  const isWarehouseLocked = lockedWarehouses !== null;
  const warehouseChoices = lockedWarehouses ?? options.warehouses;
  const warehouseId = isWarehouseLocked
    ? (shop?.homeWarehouse?.id ?? lockedWarehouses[0]?.id ?? "")
    : draft.warehouseId;

  const setLine = (key: number, changes: Partial<TLineDraft>) =>
    setDraft((current) => ({
      ...current,
      lines: current.lines.map((item) => (item.key === key ? { ...item, ...changes } : item)),
    }));

  const addLine = () =>
    setDraft((current) => ({
      ...current,
      lines: [
        ...current.lines,
        {
          key: Math.max(...current.lines.map((item) => item.key)) + 1,
          productId: "",
          quantity: "",
          price: "",
        },
      ],
    }));

  const removeLine = (key: number) =>
    setDraft((current) => ({
      ...current,
      lines: current.lines.filter((item) => item.key !== key),
    }));

  const getPrice = (line: TLineDraft) =>
    line.price ||
    options.products.find((item) => item.id === line.productId)?.sellingPrice ||
    "0.00";

  const total = addMoney(
    ...draft.lines.map((item) => multiplyMoney(getPrice(item), Number(item.quantity) || 0)),
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft, warehouseId);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      shopId: draft.shopId,
      warehouseId,
      requestedDeliveryDate: draft.requestedDeliveryDate,
      ...(canPriceOverride && draft.discountType && draft.discountValue
        ? { discountType: draft.discountType, discountValue: draft.discountValue }
        : {}),
      lines: draft.lines.map((item) => ({
        productId: item.productId,
        quantityOrdered: Number(item.quantity),
        // The price is sent only when a manager changed it; the server takes the product price.
        ...(canPriceOverride && item.price ? { unitSellingPrice: item.price } : {}),
      })),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="so-shop">Shop</Label>
          <Select
            id="so-shop"
            value={draft.shopId}
            aria-invalid={allErrors.shopId ? true : undefined}
            onChange={(event) =>
              setDraft((current) => ({ ...current, shopId: event.target.value }))
            }
          >
            <option value="">{options.isPending ? "Loading shops" : "Choose a shop"}</option>
            {options.shops.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
          <FieldError>{allErrors.shopId}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="so-warehouse">Ships from</Label>
          <Select
            id="so-warehouse"
            value={warehouseId}
            disabled={isWarehouseLocked}
            aria-invalid={allErrors.warehouseId ? true : undefined}
            onChange={(event) =>
              setDraft((current) => ({ ...current, warehouseId: event.target.value }))
            }
          >
            <option value="">Choose a warehouse</option>
            {warehouseChoices.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
          {isWarehouseLocked && (
            <span className="text-body-sm text-muted">
              Sales reps ship from the shop&apos;s own warehouse.
            </span>
          )}
          <FieldError>{allErrors.warehouseId}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="so-date">Delivery date wanted</Label>
          <Input
            id="so-date"
            type="date"
            value={draft.requestedDeliveryDate}
            aria-invalid={allErrors.requestedDeliveryDate ? true : undefined}
            onChange={(event) =>
              setDraft((current) => ({ ...current, requestedDeliveryDate: event.target.value }))
            }
          />
          <FieldError>{allErrors.requestedDeliveryDate}</FieldError>
        </div>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="text-title-sm">Order lines</legend>
        {draft.lines.map((item, index) => {
          const product = options.products.find((entry) => entry.id === item.productId);
          return (
            <div
              key={item.key}
              className="grid gap-3 rounded-md border border-hairline p-3 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end"
            >
              <div className="flex flex-col gap-1">
                <Label htmlFor={`so-product-${item.key}`}>Product {index + 1}</Label>
                <Select
                  id={`so-product-${item.key}`}
                  value={item.productId}
                  onChange={(event) =>
                    setLine(item.key, { productId: event.target.value, price: "" })
                  }
                >
                  <option value="">Choose a product</option>
                  {options.products.map((entry) => (
                    <option key={entry.id} value={entry.id}>
                      {entry.name}
                    </option>
                  ))}
                </Select>
                {product && (
                  <span className="text-body-sm text-muted">
                    {formatMoney(product.sellingPrice)} each · {formatCount(product.available)}{" "}
                    available
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <Label htmlFor={`so-qty-${item.key}`}>Quantity</Label>
                <Input
                  id={`so-qty-${item.key}`}
                  inputMode="numeric"
                  value={item.quantity}
                  onChange={(event) => setLine(item.key, { quantity: event.target.value })}
                />
              </div>
              {canPriceOverride ? (
                <div className="flex flex-col gap-1">
                  <Label htmlFor={`so-price-${item.key}`}>Price (optional)</Label>
                  <Input
                    id={`so-price-${item.key}`}
                    inputMode="decimal"
                    placeholder={product?.sellingPrice ?? ""}
                    value={item.price}
                    onChange={(event) => setLine(item.key, { price: event.target.value })}
                  />
                </div>
              ) : (
                <div />
              )}
              <Button
                variant="icon"
                size="icon"
                aria-label={`Remove line ${index + 1}`}
                disabled={draft.lines.length === 1}
                onClick={() => removeLine(item.key)}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          );
        })}
        <FieldError>{allErrors.lines}</FieldError>
        <div className="flex items-center justify-between gap-3">
          <Button variant="secondary" size="sm" onClick={addLine}>
            <Plus aria-hidden="true" />
            Add a line
          </Button>
          <span className="text-title-sm tabular-nums">Total {formatMoney(total)}</span>
        </div>
      </fieldset>

      {canPriceOverride && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <Label htmlFor="so-discount-type">Discount (optional)</Label>
            <Select
              id="so-discount-type"
              value={draft.discountType}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  discountType: event.target.value as TDraft["discountType"],
                }))
              }
            >
              <option value="">No discount</option>
              <option value="PERCENT">Percent</option>
              <option value="AMOUNT">Amount (BDT)</option>
            </Select>
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="so-discount-value">Discount value</Label>
            <Input
              id="so-discount-value"
              inputMode="decimal"
              disabled={!draft.discountType}
              value={draft.discountValue}
              aria-invalid={allErrors.discountValue ? true : undefined}
              onChange={(event) =>
                setDraft((current) => ({ ...current, discountValue: event.target.value }))
              }
            />
            <FieldError>{allErrors.discountValue}</FieldError>
          </div>
        </div>
      )}

      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Save as Pending
        </Button>
      </DialogFooter>
    </form>
  );
}

function validate(draft: TDraft, warehouseId: string) {
  const errors: TErrors = {};
  if (!draft.shopId) errors.shopId = "Choose the shop.";
  if (!warehouseId) errors.warehouseId = "Choose the warehouse the goods ship from.";
  if (!draft.requestedDeliveryDate) errors.requestedDeliveryDate = "Choose the delivery date.";
  const hasBadLine = draft.lines.some(
    (item) => !item.productId || !isWholeNumberAtLeast(item.quantity, 1),
  );
  if (hasBadLine) errors.lines = "Every line needs a product and a quantity of at least 1.";
  if (draft.discountType && !(Number(draft.discountValue) > 0)) {
    errors.discountValue = "Enter a discount above 0.";
  }
  return errors;
}
