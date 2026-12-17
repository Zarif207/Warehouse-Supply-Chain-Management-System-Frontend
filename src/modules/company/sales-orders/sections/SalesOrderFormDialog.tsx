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
import { formatBdt } from "@/lib/formatNumber";
import { isWholeNumberAtLeast } from "@/lib/validation";
import { demoSalesProducts, demoSalesShops, demoSalesWarehouses } from "../sales-orders.demo";
import type { TSalesOrderFormValues } from "../sales-orders.types";

type TSalesOrderFormDialogProps = {
  open: boolean;
  onSave: (values: TSalesOrderFormValues) => void;
  onClose: () => void;
};

export function SalesOrderFormDialog(props: TSalesOrderFormDialogProps) {
  const { open, onSave, onClose } = props;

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
        <SalesOrderForm onSave={onSave} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TLineDraft = { key: number; productName: string; quantity: string };

type TDraft = { shopName: string; warehouseName: string; lines: TLineDraft[] };

type TErrors = { shopName?: string; warehouseName?: string; lines?: string };

type TSalesOrderFormProps = {
  onSave: (values: TSalesOrderFormValues) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function SalesOrderForm(props: TSalesOrderFormProps) {
  const { onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>(() => ({
    shopName: "",
    warehouseName: "",
    lines: [{ key: 1, productName: "", quantity: "" }],
  }));
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: "shopName" | "warehouseName", value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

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
          productName: "",
          quantity: "",
        },
      ],
    }));

  const removeLine = (key: number) =>
    setDraft((current) => ({
      ...current,
      lines: current.lines.filter((item) => item.key !== key),
    }));

  const total = draft.lines.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0) * getPrice(item.productName),
    0,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      shopName: draft.shopName,
      warehouseName: draft.warehouseName,
      // The selling price comes from the product; only a manager or the owner can change it later.
      lines: draft.lines.map((item) => ({
        productName: item.productName,
        quantity: Number(item.quantity),
        unitPrice: getPrice(item.productName),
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
            value={draft.shopName}
            aria-invalid={errors.shopName ? true : undefined}
            onChange={(event) => setField("shopName", event.target.value)}
          >
            <option value="">Choose a shop</option>
            {demoSalesShops.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
          <FieldError>{errors.shopName}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="so-warehouse">Ships from</Label>
          <Select
            id="so-warehouse"
            value={draft.warehouseName}
            aria-invalid={errors.warehouseName ? true : undefined}
            onChange={(event) => setField("warehouseName", event.target.value)}
          >
            <option value="">Choose a warehouse</option>
            {demoSalesWarehouses.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
          <FieldError>{errors.warehouseName}</FieldError>
        </div>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="text-title-sm">Order lines</legend>
        {draft.lines.map((item, index) => {
          const product = demoSalesProducts.find((entry) => entry.name === item.productName);
          return (
            <div
              key={item.key}
              className="grid gap-3 rounded-md border border-hairline p-3 sm:grid-cols-[2fr_1fr_auto] sm:items-end"
            >
              <div className="flex flex-col gap-1">
                <Label htmlFor={`so-product-${item.key}`}>Product {index + 1}</Label>
                <Select
                  id={`so-product-${item.key}`}
                  value={item.productName}
                  onChange={(event) => setLine(item.key, { productName: event.target.value })}
                >
                  <option value="">Choose a product</option>
                  {demoSalesProducts.map((entry) => (
                    <option key={entry.name} value={entry.name}>
                      {entry.name}
                    </option>
                  ))}
                </Select>
                {product && (
                  <span className="text-body-sm text-muted">
                    {formatBdt(product.unitPrice)} each · {product.stock} available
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
        <FieldError>{errors.lines}</FieldError>
        <div className="flex items-center justify-between gap-3">
          <Button variant="secondary" size="sm" onClick={addLine}>
            <Plus aria-hidden="true" />
            Add a line
          </Button>
          <span className="text-title-sm tabular-nums">Total {formatBdt(total)}</span>
        </div>
      </fieldset>

      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save as Pending</Button>
      </DialogFooter>
    </form>
  );
}

function getPrice(productName: string) {
  return demoSalesProducts.find((product) => product.name === productName)?.unitPrice ?? 0;
}

function validate(draft: TDraft) {
  const errors: TErrors = {};
  if (!draft.shopName) errors.shopName = "Choose the shop.";
  if (!draft.warehouseName) errors.warehouseName = "Choose the warehouse the goods ship from.";
  const hasBadLine = draft.lines.some(
    (item) => !item.productName || !isWholeNumberAtLeast(item.quantity, 1),
  );
  if (hasBadLine) errors.lines = "Every line needs a product and a quantity of at least 1.";
  return errors;
}
