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
import type { TTransferFormValues, TTransferStock } from "../transfers.types";

type TNewTransferDialogProps = {
  open: boolean;
  warehouses: string[];
  stock: TTransferStock[];
  onSave: (values: TTransferFormValues) => void;
  onClose: () => void;
};

export function NewTransferDialog(props: TNewTransferDialogProps) {
  const { open, warehouses, stock, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>New transfer</DialogTitle>
          <DialogDescription>
            The transfer starts as a draft. Only available goods can be moved: quarantine and goods
            in transit are not listed.
          </DialogDescription>
        </DialogHeader>
        <NewTransferForm warehouses={warehouses} stock={stock} onSave={onSave} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TLineDraft = { key: number; stockId: string; quantity: string };

type TErrors = { fromWarehouse?: string; toWarehouse?: string; lines?: string };

type TNewTransferFormProps = Pick<TNewTransferDialogProps, "warehouses" | "stock" | "onSave"> & {
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function NewTransferForm(props: TNewTransferFormProps) {
  const { warehouses, stock, onSave, onCancel } = props;
  const [fromWarehouse, setFromWarehouse] = useState("");
  const [toWarehouse, setToWarehouse] = useState("");
  const [lines, setLines] = useState<TLineDraft[]>([{ key: 1, stockId: "", quantity: "" }]);
  const [errors, setErrors] = useState<TErrors>({});

  const sourceStock = stock.filter((item) => item.warehouseName === fromWarehouse);

  const setLine = (key: number, changes: Partial<TLineDraft>) =>
    setLines((current) =>
      current.map((item) => (item.key === key ? { ...item, ...changes } : item)),
    );

  const changeFrom = (value: string) => {
    setFromWarehouse(value);
    // Lines belong to the first warehouse, so a new warehouse starts with empty lines.
    setLines([{ key: 1, stockId: "", quantity: "" }]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate(fromWarehouse, toWarehouse, lines, stock);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({
      fromWarehouse,
      toWarehouse,
      lines: lines.map((item) => ({ stockId: item.stockId, quantity: Number(item.quantity) })),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="transfer-from">From</Label>
          <Select
            id="transfer-from"
            value={fromWarehouse}
            aria-invalid={errors.fromWarehouse ? true : undefined}
            onChange={(event) => changeFrom(event.target.value)}
          >
            <option value="">Choose a warehouse</option>
            {warehouses.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
          <FieldError>{errors.fromWarehouse}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="transfer-to">To</Label>
          <Select
            id="transfer-to"
            value={toWarehouse}
            aria-invalid={errors.toWarehouse ? true : undefined}
            onChange={(event) => setToWarehouse(event.target.value)}
          >
            <option value="">Choose a warehouse</option>
            {warehouses
              .filter((name) => name !== fromWarehouse)
              .map((name) => (
                <option key={name}>{name}</option>
              ))}
          </Select>
          <FieldError>{errors.toWarehouse}</FieldError>
        </div>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="text-title-sm">Products</legend>
        {lines.map((item, index) => (
          <div
            key={item.key}
            className="grid gap-3 rounded-md border border-hairline p-3 sm:grid-cols-[3fr_1fr_auto] sm:items-end"
          >
            <div className="flex flex-col gap-1">
              <Label htmlFor={`transfer-product-${item.key}`}>Product and batch {index + 1}</Label>
              <Select
                id={`transfer-product-${item.key}`}
                value={item.stockId}
                disabled={!fromWarehouse}
                onChange={(event) => setLine(item.key, { stockId: event.target.value })}
              >
                <option value="">{fromWarehouse ? "Choose a product" : "Choose From first"}</option>
                {sourceStock.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.productName}
                    {option.batch && ` · batch ${option.batch}`} · {formatCount(option.available)}{" "}
                    available
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor={`transfer-qty-${item.key}`}>Pieces</Label>
              <Input
                id={`transfer-qty-${item.key}`}
                inputMode="numeric"
                value={item.quantity}
                onChange={(event) => setLine(item.key, { quantity: event.target.value })}
              />
            </div>
            {lines.length > 1 && (
              <Button
                variant="icon"
                size="icon"
                aria-label={`Remove product ${index + 1}`}
                onClick={() => setLines((current) => current.filter((row) => row.key !== item.key))}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            )}
          </div>
        ))}
        <FieldError>{errors.lines}</FieldError>
        <Button
          variant="secondary"
          size="sm"
          className="w-fit"
          onClick={() =>
            setLines((current) => [
              ...current,
              { key: Math.max(...current.map((row) => row.key)) + 1, stockId: "", quantity: "" },
            ])
          }
        >
          <Plus aria-hidden="true" />
          Add product
        </Button>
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

function validate(
  fromWarehouse: string,
  toWarehouse: string,
  lines: TLineDraft[],
  stock: TTransferStock[],
): TErrors {
  const errors: TErrors = {};
  if (!fromWarehouse) errors.fromWarehouse = "Choose the warehouse the goods leave.";
  if (!toWarehouse) errors.toWarehouse = "Choose the warehouse that receives the goods.";
  else if (toWarehouse === fromWarehouse) errors.toWarehouse = "Choose a different warehouse.";

  const chosen = lines.map((item) => item.stockId);
  for (const item of lines) {
    const option = stock.find((entry) => entry.id === item.stockId);
    const quantity = Number(item.quantity);
    if (!option) return { ...errors, lines: "Choose a product for every line." };
    if (!Number.isInteger(quantity) || quantity < 1) {
      return { ...errors, lines: `Enter how many pieces of ${option.productName}, at least 1.` };
    }
    if (quantity > option.available) {
      return {
        ...errors,
        lines: `Only ${option.available} pieces of ${option.productName} are available.`,
      };
    }
  }
  if (new Set(chosen).size !== chosen.length) {
    errors.lines = "The same product and batch is on two lines. Use one line.";
  }
  return errors;
}
