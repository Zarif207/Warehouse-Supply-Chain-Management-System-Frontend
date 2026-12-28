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
import { addMoney, formatMoney, multiplyMoney } from "@/lib/money";
import { isWholeNumberAtLeast } from "@/lib/validation";
import type { TPurchaseOrderFormValues } from "../purchase-orders.types";
import { usePurchaseOrderOptions } from "../usePurchaseOrderOptions";

// Values the form starts with, for example from a reorder suggestion.
export type TPurchaseOrderStart = {
  supplierId?: string;
  warehouseId?: string;
  productId?: string;
  quantity?: number;
};

type TPurchaseOrderFormDialogProps = {
  open: boolean;
  start: TPurchaseOrderStart;
  saving: boolean;
  serverErrors: Record<string, string>;
  onSave: (values: TPurchaseOrderFormValues) => void;
  onClose: () => void;
};

export function PurchaseOrderFormDialog(props: TPurchaseOrderFormDialogProps) {
  const { open, start, saving, serverErrors, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>New purchase order</DialogTitle>
          <DialogDescription>
            The order starts as a draft. Send it for approval when the lines are right; an approved
            order cannot be edited.
          </DialogDescription>
        </DialogHeader>
        <PurchaseOrderForm
          start={start}
          saving={saving}
          serverErrors={serverErrors}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

// `unitCost` is null until the manager types one; then the product's usual buying price shows.
type TLineDraft = { key: number; productId: string; quantity: string; unitCost: string | null };

type TDraft = {
  supplierId: string;
  warehouseId: string;
  requestedOn: string;
  notes: string;
  lines: TLineDraft[];
};

type TErrors = {
  supplierId?: string;
  warehouseId?: string;
  requestedOn?: string;
  lines?: string;
};

type TPurchaseOrderFormProps = {
  start: TPurchaseOrderStart;
  saving: boolean;
  serverErrors: Record<string, string>;
  onSave: (values: TPurchaseOrderFormValues) => void;
  onCancel: () => void;
};

const MONEY_PATTERN = /^\d+(\.\d{1,2})?$/;

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function PurchaseOrderForm(props: TPurchaseOrderFormProps) {
  const { start, saving, serverErrors, onSave, onCancel } = props;
  const { suppliers, products, warehouses } = usePurchaseOrderOptions();
  const [draft, setDraft] = useState<TDraft>(() => ({
    supplierId: start.supplierId ?? "",
    warehouseId: start.warehouseId ?? "",
    requestedOn: "",
    notes: "",
    lines: [
      {
        key: 1,
        productId: start.productId ?? "",
        quantity: start.quantity ? String(start.quantity) : "",
        unitCost: null,
      },
    ],
  }));
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: "supplierId" | "warehouseId" | "requestedOn" | "notes", value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const setLine = (key: number, changes: Partial<TLineDraft>) =>
    setDraft((current) => ({
      ...current,
      lines: current.lines.map((item) => (item.key === key ? { ...item, ...changes } : item)),
    }));

  // Picking a product shows its usual buying price; the manager can still change it.
  const pickProduct = (key: number, productId: string) =>
    setLine(key, { productId, unitCost: null });

  const getUnitCost = (item: TLineDraft) =>
    item.unitCost ?? products.find((product) => product.id === item.productId)?.buyingPrice ?? "";

  const addLine = () =>
    setDraft((current) => ({
      ...current,
      lines: [
        ...current.lines,
        {
          key: Math.max(...current.lines.map((l) => l.key)) + 1,
          productId: "",
          quantity: "",
          unitCost: null,
        },
      ],
    }));

  const removeLine = (key: number) =>
    setDraft((current) => ({
      ...current,
      lines: current.lines.filter((item) => item.key !== key),
    }));

  const total = addMoney(
    "0.00",
    ...draft.lines
      .filter((item) => MONEY_PATTERN.test(getUnitCost(item)) && /^\d+$/.test(item.quantity))
      .map((item) => multiplyMoney(getUnitCost(item), Number(item.quantity))),
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft, getUnitCost);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      supplierId: draft.supplierId,
      warehouseId: draft.warehouseId,
      requestedDeliveryDate: draft.requestedOn,
      notes: draft.notes.trim() || null,
      lines: draft.lines.map((item) => ({
        productId: item.productId,
        quantityOrdered: Number(item.quantity),
        unitBuyingPrice: Number(getUnitCost(item)).toFixed(2),
      })),
    });
  };

  const linesError =
    errors.lines ?? Object.entries(serverErrors).find(([field]) => field.startsWith("lines"))?.[1];

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="po-supplier">Supplier</Label>
          <Select
            id="po-supplier"
            value={draft.supplierId}
            aria-invalid={errors.supplierId || serverErrors.supplierId ? true : undefined}
            onChange={(event) => setField("supplierId", event.target.value)}
          >
            <option value="">Choose a supplier</option>
            {suppliers.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </Select>
          <FieldError>{errors.supplierId ?? serverErrors.supplierId}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="po-warehouse">Deliver to</Label>
          <Select
            id="po-warehouse"
            value={draft.warehouseId}
            aria-invalid={errors.warehouseId || serverErrors.warehouseId ? true : undefined}
            onChange={(event) => setField("warehouseId", event.target.value)}
          >
            <option value="">Choose a warehouse</option>
            {warehouses.map((warehouse) => (
              <option key={warehouse.id} value={warehouse.id}>
                {warehouse.name}
              </option>
            ))}
          </Select>
          <FieldError>{errors.warehouseId ?? serverErrors.warehouseId}</FieldError>
        </div>
      </div>
      <div className="flex flex-col gap-1 sm:max-w-xs">
        <Label htmlFor="po-requested">Requested delivery date</Label>
        <Input
          id="po-requested"
          type="date"
          value={draft.requestedOn}
          aria-invalid={errors.requestedOn || serverErrors.requestedDeliveryDate ? true : undefined}
          onChange={(event) => setField("requestedOn", event.target.value)}
        />
        <FieldError>{errors.requestedOn ?? serverErrors.requestedDeliveryDate}</FieldError>
        <p className="text-body-sm text-muted">
          The supplier answers with their own promised date.
        </p>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="text-title-sm">Order lines</legend>
        {draft.lines.map((item, index) => (
          <div
            key={item.key}
            className="grid gap-3 rounded-md border border-hairline p-3 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end"
          >
            <div className="flex flex-col gap-1">
              <Label htmlFor={`po-product-${item.key}`}>Product {index + 1}</Label>
              <Select
                id={`po-product-${item.key}`}
                value={item.productId}
                onChange={(event) => pickProduct(item.key, event.target.value)}
              >
                <option value="">Choose a product</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor={`po-qty-${item.key}`}>Quantity</Label>
              <Input
                placeholder="0"
                id={`po-qty-${item.key}`}
                inputMode="numeric"
                value={item.quantity}
                onChange={(event) => setLine(item.key, { quantity: event.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor={`po-cost-${item.key}`}>Unit cost (BDT)</Label>
              <Input
                placeholder="0"
                id={`po-cost-${item.key}`}
                inputMode="decimal"
                value={getUnitCost(item)}
                onChange={(event) => setLine(item.key, { unitCost: event.target.value })}
              />
            </div>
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
        ))}
        <FieldError>{linesError}</FieldError>
        <div className="flex items-center justify-between gap-3">
          <Button variant="secondary" size="sm" onClick={addLine}>
            <Plus aria-hidden="true" />
            Add a line
          </Button>
          <span className="text-title-sm tabular-nums">Total {formatMoney(total)}</span>
        </div>
      </fieldset>

      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Save draft
        </Button>
      </DialogFooter>
    </form>
  );
}

function validate(draft: TDraft, getUnitCost: (item: TLineDraft) => string) {
  const errors: TErrors = {};
  if (!draft.supplierId) errors.supplierId = "Choose a supplier.";
  if (!draft.warehouseId) errors.warehouseId = "Choose the warehouse that receives the goods.";
  if (!draft.requestedOn) errors.requestedOn = "Enter the date you want the goods.";
  const hasBadLine = draft.lines.some(
    (item) =>
      !item.productId ||
      !isWholeNumberAtLeast(item.quantity, 1) ||
      !MONEY_PATTERN.test(getUnitCost(item).trim()),
  );
  if (hasBadLine) {
    errors.lines = "Every line needs a product, a quantity of at least 1 and a unit cost.";
  }
  return errors;
}
