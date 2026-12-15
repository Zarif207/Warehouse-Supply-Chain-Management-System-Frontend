import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import type { TProduct, TProductFormValues } from "../products.types";

type TProductFormDialogProps = {
  open: boolean;
  // The product being edited, or null when adding a new one.
  product: TProduct | null;
  existingCodes: string[];
  onSave: (values: TProductFormValues) => void;
  onClose: () => void;
};

export function ProductFormDialog(props: TProductFormDialogProps) {
  const { open, product, existingCodes, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{product ? "Edit product" : "Add product"}</DialogTitle>
          <DialogDescription>
            Stock is counted in pieces. Prices are per piece, and the selling price includes VAT.
          </DialogDescription>
        </DialogHeader>
        <ProductForm
          product={product}
          existingCodes={existingCodes}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TDraft = {
  name: string;
  code: string;
  buyingPrice: string;
  sellingPrice: string;
  piecesPerCarton: string;
  reorderPoint: string;
  tracksBatches: boolean;
};

type TErrors = Partial<Record<keyof TDraft, string>>;

type TProductFormProps = {
  product: TProduct | null;
  existingCodes: string[];
  onSave: (values: TProductFormValues) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function ProductForm(props: TProductFormProps) {
  const { product, existingCodes, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>(() => toDraft(product));
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: keyof TDraft, value: string | boolean) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft, existingCodes);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      name: draft.name.trim(),
      code: draft.code.trim(),
      buyingPrice: Number(draft.buyingPrice),
      sellingPrice: Number(draft.sellingPrice),
      piecesPerCarton: Number(draft.piecesPerCarton),
      reorderPoint: Number(draft.reorderPoint),
      tracksBatches: draft.tracksBatches,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        label="Product name"
        name="name"
        value={draft.name}
        error={errors.name}
        onChange={setField}
      />
      <TextField
        label="Code or barcode (optional)"
        name="code"
        value={draft.code}
        error={errors.code}
        hint="Leave it empty and the system gives the product a code."
        onChange={setField}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Buying price (BDT)"
          name="buyingPrice"
          type="number"
          value={draft.buyingPrice}
          error={errors.buyingPrice}
          onChange={setField}
        />
        <TextField
          label="Selling price (BDT)"
          name="sellingPrice"
          type="number"
          value={draft.sellingPrice}
          error={errors.sellingPrice}
          onChange={setField}
        />
        <TextField
          label="Pieces in one carton"
          name="piecesPerCarton"
          type="number"
          value={draft.piecesPerCarton}
          error={errors.piecesPerCarton}
          onChange={setField}
        />
        <TextField
          label="Reorder point (pieces)"
          name="reorderPoint"
          type="number"
          value={draft.reorderPoint}
          error={errors.reorderPoint}
          onChange={setField}
        />
      </div>
      <div className="flex items-start gap-3">
        <Checkbox
          id="product-tracksBatches"
          checked={draft.tracksBatches}
          onChange={(event) => setField("tracksBatches", event.target.checked)}
          className="mt-0.5"
        />
        <div className="flex flex-col">
          <Label htmlFor="product-tracksBatches" className="text-body-md text-ink">
            Track batches and expiry dates
          </Label>
          <span className="text-body-sm text-muted">
            Turn this on for products that expire, such as juice.
          </span>
        </div>
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{product ? "Save changes" : "Add product"}</Button>
      </DialogFooter>
    </form>
  );
}

type TTextFieldProps = {
  label: string;
  name: keyof TDraft;
  value: string;
  error?: string;
  hint?: string;
  type?: "text" | "number";
  onChange: (field: keyof TDraft, value: string) => void;
};

function TextField(props: TTextFieldProps) {
  const { label, name, value, error, hint, type = "text", onChange } = props;
  const id = `product-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        inputMode={type === "number" ? "decimal" : undefined}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={(event) => onChange(name, event.target.value)}
      />
      {hint && !error && (
        <span id={`${id}-hint`} className="text-body-sm text-muted">
          {hint}
        </span>
      )}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

function toDraft(product: TProduct | null): TDraft {
  if (!product) {
    return {
      name: "",
      code: "",
      buyingPrice: "",
      sellingPrice: "",
      piecesPerCarton: "1",
      reorderPoint: "0",
      tracksBatches: false,
    };
  }
  return {
    name: product.name,
    code: product.code,
    buyingPrice: String(product.buyingPrice),
    sellingPrice: String(product.sellingPrice),
    piecesPerCarton: String(product.piecesPerCarton),
    reorderPoint: String(product.reorderPoint),
    tracksBatches: product.tracksBatches,
  };
}

function validate(draft: TDraft, existingCodes: string[]) {
  const errors: TErrors = {};
  const code = draft.code.trim().toLowerCase();

  if (!draft.name.trim()) errors.name = "Enter the product name.";
  if (code && existingCodes.some((existing) => existing.toLowerCase() === code)) {
    errors.code = "Another product already uses this code.";
  }
  if (!isNumberAtLeast(draft.buyingPrice, 0)) errors.buyingPrice = "Enter a price of 0 or more.";
  if (!isNumberAtLeast(draft.sellingPrice, 0)) errors.sellingPrice = "Enter a price of 0 or more.";
  if (!isWholeNumberAtLeast(draft.piecesPerCarton, 1))
    errors.piecesPerCarton = "Enter a whole number of at least 1.";
  if (!isWholeNumberAtLeast(draft.reorderPoint, 0))
    errors.reorderPoint = "Enter a whole number of 0 or more.";
  return errors;
}

function isNumberAtLeast(raw: string, min: number) {
  const value = Number(raw);
  return raw.trim() !== "" && Number.isFinite(value) && value >= min;
}

function isWholeNumberAtLeast(raw: string, min: number) {
  return isNumberAtLeast(raw, min) && Number.isInteger(Number(raw));
}
