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
import { demoOrderProducts, demoSupplierNames, demoWarehouseNames } from "../purchase-orders.demo";
import type { TPurchaseOrderFormValues } from "../purchase-orders.types";

type TPurchaseOrderFormDialogProps = {
  open: boolean;
  onSave: (values: TPurchaseOrderFormValues) => void;
  onClose: () => void;
};

export function PurchaseOrderFormDialog(props: TPurchaseOrderFormDialogProps) {
  const { open, onSave, onClose } = props;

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
        <PurchaseOrderForm onSave={onSave} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TLineDraft = { key: number; productName: string; ordered: string; unitCost: string };

type TDraft = {
  supplierName: string;
  warehouseName: string;
  expectedOn: string;
  lines: TLineDraft[];
};

type TErrors = {
  supplierName?: string;
  warehouseName?: string;
  expectedOn?: string;
  lines?: string;
};

type TPurchaseOrderFormProps = {
  onSave: (values: TPurchaseOrderFormValues) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function PurchaseOrderForm(props: TPurchaseOrderFormProps) {
  const { onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>(() => ({
    supplierName: "",
    warehouseName: "",
    expectedOn: "",
    lines: [emptyLine(1)],
  }));
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: "supplierName" | "warehouseName" | "expectedOn", value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const setLine = (key: number, changes: Partial<TLineDraft>) =>
    setDraft((current) => ({
      ...current,
      lines: current.lines.map((item) => (item.key === key ? { ...item, ...changes } : item)),
    }));

  // Picking a product fills in its usual buying price; the manager can still change it.
  const pickProduct = (key: number, productName: string) => {
    const product = demoOrderProducts.find((item) => item.name === productName);
    setLine(key, { productName, unitCost: product ? String(product.unitCost) : "" });
  };

  const addLine = () =>
    setDraft((current) => ({
      ...current,
      lines: [...current.lines, emptyLine(Math.max(...current.lines.map((l) => l.key)) + 1)],
    }));

  const removeLine = (key: number) =>
    setDraft((current) => ({
      ...current,
      lines: current.lines.filter((item) => item.key !== key),
    }));

  const total = draft.lines.reduce(
    (sum, item) => sum + (Number(item.ordered) || 0) * (Number(item.unitCost) || 0),
    0,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      supplierName: draft.supplierName,
      warehouseName: draft.warehouseName,
      expectedOn: draft.expectedOn,
      lines: draft.lines.map((item) => ({
        productName: item.productName,
        ordered: Number(item.ordered),
        unitCost: Number(item.unitCost),
      })),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="po-supplier">Supplier</Label>
          <Select
            id="po-supplier"
            value={draft.supplierName}
            aria-invalid={errors.supplierName ? true : undefined}
            onChange={(event) => setField("supplierName", event.target.value)}
          >
            <option value="">Choose a supplier</option>
            {demoSupplierNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
          <FieldError>{errors.supplierName}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="po-warehouse">Deliver to</Label>
          <Select
            id="po-warehouse"
            value={draft.warehouseName}
            aria-invalid={errors.warehouseName ? true : undefined}
            onChange={(event) => setField("warehouseName", event.target.value)}
          >
            <option value="">Choose a warehouse</option>
            {demoWarehouseNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
          <FieldError>{errors.warehouseName}</FieldError>
        </div>
      </div>
      <div className="flex flex-col gap-1 sm:max-w-xs">
        <Label htmlFor="po-expected">Expected delivery date</Label>
        <Input
          id="po-expected"
          type="date"
          value={draft.expectedOn}
          aria-invalid={errors.expectedOn ? true : undefined}
          onChange={(event) => setField("expectedOn", event.target.value)}
        />
        <FieldError>{errors.expectedOn}</FieldError>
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
                value={item.productName}
                onChange={(event) => pickProduct(item.key, event.target.value)}
              >
                <option value="">Choose a product</option>
                {demoOrderProducts.map((product) => (
                  <option key={product.name} value={product.name}>
                    {product.name}
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor={`po-qty-${item.key}`}>Quantity</Label>
              <Input
                id={`po-qty-${item.key}`}
                inputMode="numeric"
                value={item.ordered}
                onChange={(event) => setLine(item.key, { ordered: event.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor={`po-cost-${item.key}`}>Unit cost (BDT)</Label>
              <Input
                id={`po-cost-${item.key}`}
                inputMode="decimal"
                value={item.unitCost}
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
        <Button type="submit">Save draft</Button>
      </DialogFooter>
    </form>
  );
}

function emptyLine(key: number): TLineDraft {
  return { key, productName: "", ordered: "", unitCost: "" };
}

function validate(draft: TDraft) {
  const errors: TErrors = {};
  if (!draft.supplierName) errors.supplierName = "Choose a supplier.";
  if (!draft.warehouseName) errors.warehouseName = "Choose the warehouse that receives the goods.";
  if (!draft.expectedOn) errors.expectedOn = "Enter the date you expect the goods.";
  const hasBadLine = draft.lines.some(
    (item) =>
      !item.productName ||
      !isWholeNumberAtLeast(item.ordered, 1) ||
      Number.isNaN(Number(item.unitCost)) ||
      item.unitCost.trim() === "" ||
      Number(item.unitCost) < 0,
  );
  if (hasBadLine) {
    errors.lines = "Every line needs a product, a quantity of at least 1 and a unit cost.";
  }
  return errors;
}
