import { type FormEvent, useState } from "react";
import { TextField } from "@/components/TextField";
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
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { isNumberAtLeast, isWholeNumberAtLeast } from "@/lib/validation";
import { useSuppliers } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import { useCategories } from "../services/products.service.hooks";
import type { TProduct, TProductFormValues } from "../products.types";

type TProductFormDialogProps = {
  open: boolean;
  // The product being edited, or null when adding a new one.
  product: TProduct | null;
  saving: boolean;
  // Field messages from the backend (422), keyed like the form fields.
  serverErrors: Record<string, string>;
  onSave: (values: TProductFormValues) => void;
  onClose: () => void;
};

export function ProductFormDialog(props: TProductFormDialogProps) {
  const { open, product, saving, serverErrors, onSave, onClose } = props;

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
          saving={saving}
          serverErrors={serverErrors}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TDraft = {
  name: string;
  sku: string;
  barcode: string;
  categoryId: string;
  mainSupplierId: string;
  buyingPrice: string;
  sellingPrice: string;
  cartonSize: string;
  reorderPoint: string;
  tracksBatch: boolean;
};

type TErrors = Partial<Record<keyof TDraft, string>>;

type TProductFormProps = Omit<TProductFormDialogProps, "open" | "onClose"> & {
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function ProductForm(props: TProductFormProps) {
  const { product, saving, serverErrors, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>(() => toDraft(product));
  const [errors, setErrors] = useState<TErrors>({});
  const categories = useCategories();
  const suppliers = useSuppliers({ query: "", access: "all", owing: "all" });
  const supplierList = suppliers.data?.pages.flatMap((page) => page.data) ?? [];

  const setField = (field: keyof TDraft, value: string | boolean) =>
    setDraft((current) => ({ ...current, [field]: value }));
  const fieldError = (name: keyof TDraft) => errors[name] ?? serverErrors[name];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      name: draft.name.trim(),
      sku: draft.sku.trim(),
      barcode: draft.barcode.trim(),
      categoryId: draft.categoryId,
      mainSupplierId: draft.mainSupplierId,
      cartonSize: Number(draft.cartonSize),
      buyingPrice: Number(draft.buyingPrice).toFixed(2),
      sellingPrice: Number(draft.sellingPrice).toFixed(2),
      tracksBatch: draft.tracksBatch,
      reorderPoint: Number(draft.reorderPoint),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        idPrefix="product"
        label="Product name"
        name="name"
        placeholder="Mango Juice 250 ml"
        value={draft.name}
        error={fieldError("name")}
        onChange={setField}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {/* The SKU is fixed after the product exists, so only a new product can set it. */}
        {!product && (
          <TextField
            idPrefix="product"
            label="SKU (optional)"
            name="sku"
            placeholder="MJ-250"
            value={draft.sku}
            error={fieldError("sku")}
            hint="Leave it empty and the system makes one."
            onChange={setField}
          />
        )}
        <TextField
          idPrefix="product"
          label="Barcode (optional)"
          name="barcode"
          placeholder="2000000010007"
          value={draft.barcode}
          error={fieldError("barcode")}
          onChange={setField}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="product-categoryId">Category</Label>
          <Select
            id="product-categoryId"
            value={draft.categoryId}
            onChange={(event) => setField("categoryId", event.target.value)}
            aria-invalid={Boolean(fieldError("categoryId"))}
          >
            <option value="">No category</option>
            {categories.data?.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="product-mainSupplierId">Main supplier</Label>
          <Select
            id="product-mainSupplierId"
            value={draft.mainSupplierId}
            onChange={(event) => setField("mainSupplierId", event.target.value)}
          >
            <option value="">No main supplier</option>
            {supplierList.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="product"
          label="Buying price (BDT)"
          name="buyingPrice"
          placeholder="50"
          type="number"
          value={draft.buyingPrice}
          error={fieldError("buyingPrice")}
          onChange={setField}
        />
        <TextField
          idPrefix="product"
          label="Selling price (BDT)"
          name="sellingPrice"
          placeholder="60"
          type="number"
          value={draft.sellingPrice}
          error={fieldError("sellingPrice")}
          onChange={setField}
        />
        <TextField
          idPrefix="product"
          label="Pieces in one carton"
          name="cartonSize"
          placeholder="24"
          type="number"
          value={draft.cartonSize}
          error={fieldError("cartonSize")}
          onChange={setField}
        />
        <TextField
          idPrefix="product"
          label="Reorder point (pieces)"
          name="reorderPoint"
          placeholder="100"
          type="number"
          value={draft.reorderPoint}
          error={fieldError("reorderPoint")}
          onChange={setField}
        />
      </div>
      <div className="flex items-start gap-3">
        <Checkbox
          id="product-tracksBatch"
          checked={draft.tracksBatch}
          onChange={(event) => setField("tracksBatch", event.target.checked)}
          className="mt-0.5"
        />
        <div className="flex flex-col">
          <Label htmlFor="product-tracksBatch" className="text-body-md text-ink">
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
        <Button type="submit" disabled={saving}>
          {product ? "Save changes" : "Add product"}
        </Button>
      </DialogFooter>
    </form>
  );
}

function toDraft(product: TProduct | null): TDraft {
  if (!product) {
    return {
      name: "",
      sku: "",
      barcode: "",
      categoryId: "",
      mainSupplierId: "",
      buyingPrice: "",
      sellingPrice: "",
      cartonSize: "1",
      reorderPoint: "0",
      tracksBatch: false,
    };
  }
  return {
    name: product.name,
    sku: product.sku,
    barcode: product.barcode ?? "",
    categoryId: product.category?.id ?? "",
    mainSupplierId: product.mainSupplier?.id ?? "",
    buyingPrice: product.buyingPrice ?? "",
    sellingPrice: product.sellingPrice,
    cartonSize: String(product.cartonSize),
    reorderPoint: String(product.reorderPoint ?? 0),
    tracksBatch: product.tracksBatch,
  };
}

// The server checks that the SKU and barcode are unique and answers 422 with the field.
function validate(draft: TDraft) {
  const errors: TErrors = {};
  if (!draft.name.trim()) errors.name = "Enter the product name.";
  if (!isNumberAtLeast(draft.buyingPrice, 0)) errors.buyingPrice = "Enter a price of 0 or more.";
  if (!isNumberAtLeast(draft.sellingPrice, 0)) errors.sellingPrice = "Enter a price of 0 or more.";
  if (!isWholeNumberAtLeast(draft.cartonSize, 1))
    errors.cartonSize = "Enter a whole number of at least 1.";
  if (!isWholeNumberAtLeast(draft.reorderPoint, 0))
    errors.reorderPoint = "Enter a whole number of 0 or more.";
  return errors;
}
