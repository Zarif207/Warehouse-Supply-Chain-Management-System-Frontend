import { type FormEvent, useState } from "react";
import { TextField } from "@/components/TextField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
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
import { isWholeNumberAtLeast } from "@/lib/validation";
import { checkGoods, getPieces, toBatchCode, toMoney } from "../opening-balances-form";
import type {
  TFormErrors,
  TGoodsDraft,
  TOpeningData,
  TOpeningGoods,
} from "../opening-balances.types";
import { SelectField } from "./SelectField";

type TGoodsFormDialogProps = {
  open: boolean;
  data: TOpeningData;
  goods: TOpeningGoods[];
  onSave: (item: TOpeningGoods) => void;
  onClose: () => void;
};

export function GoodsFormDialog(props: TGoodsFormDialogProps) {
  const { open, data, goods, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add goods on a shelf</DialogTitle>
          <DialogDescription>
            One line for one product, batch and shelf. The same batch on two shelves is two lines.
          </DialogDescription>
        </DialogHeader>
        <GoodsForm data={data} goods={goods} onSave={onSave} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TGoodsFormProps = Pick<TGoodsFormDialogProps, "data" | "goods" | "onSave"> & {
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function GoodsForm(props: TGoodsFormProps) {
  const { data, goods, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TGoodsDraft>({
    productId: "",
    // A manager of one warehouse does not have to choose it.
    warehouseId: data.warehouses.length === 1 ? data.warehouses[0].id : "",
    shelfId: "",
    batch: "",
    expiresOn: "",
    quantity: "",
    unit: "pieces",
    buyingPrice: "",
  });
  const [errors, setErrors] = useState<TFormErrors<TGoodsDraft>>({});

  const product = data.products.find((item) => item.id === draft.productId);
  const warehouse = data.warehouses.find((item) => item.id === draft.warehouseId);

  const setField = (name: keyof TGoodsDraft, value: string) =>
    setDraft((current) => ({ ...current, [name]: value }));

  const changeProduct = (productId: string) => {
    const next = data.products.find((item) => item.id === productId);
    setDraft((current) => ({
      ...current,
      productId,
      batch: "",
      expiresOn: "",
      // The price from the product page is a start. The old stock may have cost something else.
      buyingPrice: next?.buyingPrice ?? "",
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = checkGoods(draft, data, goods);
    setErrors(next);
    const shelf = warehouse?.shelves.find((item) => item.id === draft.shelfId);
    if (Object.keys(next).length > 0 || !product || !warehouse || !shelf) return;
    onSave({
      id: crypto.randomUUID(),
      state: "draft",
      productId: product.id,
      productName: product.name,
      warehouseName: warehouse.name,
      shelfId: shelf.id,
      shelf: shelf.code,
      batch: product.tracksBatches ? toBatchCode(draft.batch) : "",
      expiresOn: product.tracksBatches ? draft.expiresOn : "",
      quantity: getPieces(draft, product),
      buyingPrice: toMoney(draft.buyingPrice),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <SelectField
        id="goods-product"
        label="Product"
        value={draft.productId}
        error={errors.productId}
        placeholder="Choose a product"
        options={data.products.map((item) => ({ value: item.id, label: item.name }))}
        onChange={changeProduct}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          id="goods-warehouse"
          label="Warehouse"
          value={draft.warehouseId}
          error={errors.warehouseId}
          placeholder="Choose a warehouse"
          options={data.warehouses.map((item) => ({ value: item.id, label: item.name }))}
          // Shelves belong to a warehouse, so another warehouse starts without a shelf.
          onChange={(value) =>
            setDraft((current) => ({ ...current, warehouseId: value, shelfId: "" }))
          }
        />
        <SelectField
          id="goods-shelf"
          label="Shelf"
          value={draft.shelfId}
          error={errors.shelfId}
          disabled={!warehouse}
          placeholder={warehouse ? "Choose a shelf" : "Choose a warehouse first"}
          options={(warehouse?.shelves ?? []).map((shelf) => ({
            value: shelf.id,
            label: shelf.code,
          }))}
          onChange={(value) => setField("shelfId", value)}
        />
      </div>
      {product?.tracksBatches && (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            idPrefix="goods"
            name="batch"
            placeholder="MJ-2412"
            label="Batch"
            value={draft.batch}
            error={errors.batch}
            onChange={setField}
          />
          <div className="flex flex-col gap-1">
            <Label htmlFor="goods-expiry">Expiry date</Label>
            <Input
              id="goods-expiry"
              type="date"
              value={draft.expiresOn}
              aria-invalid={errors.expiresOn ? true : undefined}
              aria-describedby={errors.expiresOn ? "goods-expiry-error" : undefined}
              onChange={(event) => setField("expiresOn", event.target.value)}
            />
            <FieldError id="goods-expiry-error">{errors.expiresOn}</FieldError>
            {draft.expiresOn && draft.expiresOn < data.today && !errors.expiresOn && (
              <p className="text-body-sm text-error-strong" role="status">
                These goods have expired and cannot be sold.
              </p>
            )}
          </div>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <TextField
          idPrefix="goods"
          name="quantity"
          placeholder="240"
          type="number"
          label="Quantity"
          value={draft.quantity}
          error={errors.quantity}
          hint={
            product && draft.unit === "cartons" && isWholeNumberAtLeast(draft.quantity, 1)
              ? `${formatCount(getPieces(draft, product))} pieces`
              : undefined
          }
          onChange={setField}
        />
        <div className="flex flex-col gap-1">
          <Label htmlFor="goods-unit">Counted in</Label>
          <Select
            id="goods-unit"
            value={draft.unit}
            onChange={(event) => setField("unit", event.target.value)}
          >
            <option value="pieces">Pieces</option>
            <option value="cartons">
              Cartons{product ? ` of ${product.piecesPerCarton}` : ""}
            </option>
          </Select>
        </div>
        <TextField
          idPrefix="goods"
          name="buyingPrice"
          placeholder="50"
          type="number"
          label="Buying price per piece"
          value={draft.buyingPrice}
          error={errors.buyingPrice}
          onChange={setField}
        />
      </div>
      <DialogFooter>
        <BaseButton variant="secondary" onClick={onCancel}>
          Cancel
        </BaseButton>
        <BaseButton type="submit">Add to the list</BaseButton>
      </DialogFooter>
    </form>
  );
}
