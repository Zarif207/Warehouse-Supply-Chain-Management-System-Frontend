import { Plus, Trash2 } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { useCreateTransfer, useTransferDestinations } from "../services/transfers.service.hooks";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCount } from "@/lib/formatNumber";
import {
  useInventory,
  useInventoryProduct,
} from "@/modules/company/inventory/services/inventory.service.hooks";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import type { TTransferFormValues } from "../transfers.types";

type TNewTransferDialogProps = { open: boolean; onClose: () => void };
export function NewTransferDialog({ open, onClose }: TNewTransferDialogProps) {
  return (
    <MultipageModal open={open} onOpenChange={(next) => !next && onClose()} initialPageId="new">
      <MultipageModal.Page
        id="new"
        size="lg"
        title="New transfer"
        description="Only goods that are free to move are offered"
      >
        <CreateForm />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function CreateForm() {
  const mutation = useCreateTransfer();
  const { goTo, requestClose } = useMultipageModalSelector();
  const [error, setError] = useState("");
  return (
    <NewTransferForm
      saving={mutation.isPending}
      serverError={error}
      onCancel={requestClose}
      onSave={(values) =>
        mutation.mutate(values, {
          onSuccess: () =>
            goTo(MODAL_KEYS.success, {
              title: "Draft saved",
              message: "Nothing has left the warehouse yet.",
              artwork: (
                <div className="w-full rounded-md p-4 shadow-card">
                  <p>{values.lines.length} product lines</p>
                  <p>{values.lines.reduce((sum, l) => sum + l.quantitySent, 0)} pieces</p>
                  <p>Next step: Send it</p>
                </div>
              ),
            }),
          onError: (e) => setError(e.message),
        })
      }
    />
  );
}
// `available` is what the chosen batch can give, read when the batch is picked.
type TLineDraft = {
  key: number;
  productId: string;
  batchId: string;
  available: number;
  quantity: string;
};

type TErrors = { fromWarehouse?: string; toWarehouse?: string; lines?: string };

type TNewTransferFormProps = {
  saving: boolean;
  serverError: string;
  onSave: (values: TTransferFormValues) => void;
  onCancel: () => void;
};

const emptyLine = (key: number): TLineDraft => ({
  key,
  productId: "",
  batchId: "",
  available: 0,
  quantity: "",
});

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function NewTransferForm(props: TNewTransferFormProps) {
  const { saving, serverError, onSave, onCancel } = props;
  const warehousesQuery = useWarehouses();
  const warehouses = warehousesQuery.data ?? [];
  const destinations = useTransferDestinations().data ?? [];
  const [fromWarehouse, setFromWarehouse] = useState("");
  const [toWarehouse, setToWarehouse] = useState("");
  const [lines, setLines] = useState<TLineDraft[]>([emptyLine(1)]);
  const [errors, setErrors] = useState<TErrors>({});

  const setLine = (key: number, changes: Partial<TLineDraft>) =>
    setLines((current) =>
      current.map((item) => (item.key === key ? { ...item, ...changes } : item)),
    );

  const changeFrom = (value: string) => {
    setFromWarehouse(value);
    // Lines belong to the first warehouse, so a new warehouse starts with empty lines.
    setLines([emptyLine(1)]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate(fromWarehouse, toWarehouse, lines);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({
      fromWarehouseId: fromWarehouse,
      toWarehouseId: toWarehouse,
      lines: lines.map((item) => ({
        productId: item.productId,
        batchId: item.batchId,
        quantitySent: Number(item.quantity),
      })),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <MultipageModal.Body>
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
              {warehouses.map((warehouse) => (
                <option key={warehouse.id} value={warehouse.id}>
                  {warehouse.name}
                </option>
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
              {destinations
                .filter((warehouse) => warehouse.id !== fromWarehouse)
                .map((warehouse) => (
                  <option key={warehouse.id} value={warehouse.id}>
                    {warehouse.name}
                  </option>
                ))}
            </Select>
            <FieldError>{errors.toWarehouse}</FieldError>
          </div>
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="text-title-sm">Products</legend>
          {fromWarehouse ? (
            <StockLines
              key={fromWarehouse}
              warehouseId={fromWarehouse}
              lines={lines}
              canRemove={lines.length > 1}
              onChange={setLine}
              onRemove={(key) => setLines((current) => current.filter((row) => row.key !== key))}
            />
          ) : (
            <p className="text-body-sm text-muted">Choose the warehouse the goods leave first.</p>
          )}
          <FieldError>{errors.lines ?? serverError}</FieldError>
          <Button
            variant="secondary"
            size="sm"
            className="w-fit"
            disabled={!fromWarehouse}
            onClick={() =>
              setLines((current) => [
                ...current,
                emptyLine(Math.max(...current.map((row) => row.key)) + 1),
              ])
            }
          >
            <Plus aria-hidden="true" />
            Add product
          </Button>
        </fieldset>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Save draft
        </Button>
      </MultipageModal.Footer>
    </form>
  );
}

type TStockLinesProps = {
  warehouseId: string;
  lines: TLineDraft[];
  canRemove: boolean;
  onChange: (key: number, changes: Partial<TLineDraft>) => void;
  onRemove: (key: number) => void;
};

// Product choices come from the inventory of the first warehouse. The select needs every product
// that has pieces to give, so the paged list keeps loading until its last page.
function StockLines(props: TStockLinesProps) {
  const { warehouseId, lines, canRemove, onChange, onRemove } = props;
  const inventoryQuery = useInventory({ query: "", warehouseId, attention: false });
  const { hasNextPage, isFetchingNextPage, fetchNextPage } = inventoryQuery;

  useEffect(() => {
    if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (inventoryQuery.isPending) return <Skeleton className="h-20 w-full" aria-busy="true" />;
  if (inventoryQuery.isError) {
    return (
      <FieldError>
        Could not load the stock of this warehouse. Close the form and try again.
      </FieldError>
    );
  }

  const products = inventoryQuery.data.pages
    .flatMap((page) => page.data)
    .filter((row) => row.available > 0);

  return (
    <>
      {lines.map((item, index) => (
        <div
          key={item.key}
          className="grid gap-3 rounded-md shadow-card p-3 sm:grid-cols-[2fr_2fr_1fr_auto] sm:items-end"
        >
          <div className="flex flex-col gap-1">
            <Label htmlFor={`transfer-product-${item.key}`}>Product {index + 1}</Label>
            <Select
              id={`transfer-product-${item.key}`}
              value={item.productId}
              onChange={(event) =>
                onChange(item.key, {
                  productId: event.target.value,
                  batchId: "",
                  available: 0,
                  quantity: "",
                })
              }
            >
              <option value="">Choose a product</option>
              {products.map((row) => (
                <option key={row.product.id} value={row.product.id}>
                  {row.product.name} · {formatCount(row.available)} available
                </option>
              ))}
            </Select>
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor={`transfer-batch-${item.key}`}>Batch</Label>
            {item.productId ? (
              <BatchSelect
                id={`transfer-batch-${item.key}`}
                productId={item.productId}
                warehouseId={warehouseId}
                value={item.batchId}
                onChange={(batchId, available) => onChange(item.key, { batchId, available })}
              />
            ) : (
              <Select id={`transfer-batch-${item.key}`} disabled>
                <option>Choose a product first</option>
              </Select>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor={`transfer-qty-${item.key}`}>Pieces</Label>
            <Input
              placeholder="0"
              id={`transfer-qty-${item.key}`}
              inputMode="numeric"
              value={item.quantity}
              onChange={(event) => onChange(item.key, { quantity: event.target.value })}
            />
          </div>
          {canRemove && (
            <Button
              variant="icon"
              size="icon"
              aria-label={`Remove product ${index + 1}`}
              onClick={() => onRemove(item.key)}
            >
              <Trash2 aria-hidden="true" />
            </Button>
          )}
        </div>
      ))}
    </>
  );
}

type TBatchSelectProps = {
  id: string;
  productId: string;
  warehouseId: string;
  value: string;
  onChange: (batchId: string, available: number) => void;
};

// Batches with pieces to give in this warehouse: on hand minus reserved, summed over the shelves.
function BatchSelect(props: TBatchSelectProps) {
  const { id, productId, warehouseId, value, onChange } = props;
  const productQuery = useInventoryProduct(productId);

  const batches = new Map<string, { label: string; available: number }>();
  for (const location of productQuery.data?.warehouses.find(
    (entry) => entry.warehouse.id === warehouseId,
  )?.locations ?? []) {
    if (!location.batch || location.batch.status !== "ACTIVE" || location.shelf.type !== "SHELF")
      continue;
    const pieces = location.onHand - location.reserved;
    const known = batches.get(location.batch.id);
    batches.set(location.batch.id, {
      label: location.batch.batchNumber,
      available: (known?.available ?? 0) + pieces,
    });
  }

  return (
    <Select
      id={id}
      value={value}
      disabled={productQuery.isPending || batches.size === 0}
      onChange={(event) =>
        onChange(event.target.value, batches.get(event.target.value)?.available ?? 0)
      }
    >
      <option value="">
        {productQuery.isPending
          ? "Loading…"
          : batches.size === 0
            ? "No batch to move"
            : "Choose a batch"}
      </option>
      {[...batches]
        .filter(([, batch]) => batch.available > 0)
        .map(([batchId, batch]) => (
          <option key={batchId} value={batchId}>
            {batch.label} · {formatCount(batch.available)} available
          </option>
        ))}
    </Select>
  );
}

function validate(fromWarehouse: string, toWarehouse: string, lines: TLineDraft[]): TErrors {
  const errors: TErrors = {};
  if (!fromWarehouse) errors.fromWarehouse = "Choose the warehouse the goods leave.";
  if (!toWarehouse) errors.toWarehouse = "Choose the warehouse that receives the goods.";
  else if (toWarehouse === fromWarehouse) errors.toWarehouse = "Choose a different warehouse.";

  for (const [index, item] of lines.entries()) {
    const quantity = Number(item.quantity);
    if (!item.productId || !item.batchId) {
      return { ...errors, lines: `Choose a product and a batch for line ${index + 1}.` };
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return { ...errors, lines: `Enter how many pieces for line ${index + 1}, at least 1.` };
    }
    if (quantity > item.available) {
      return {
        ...errors,
        lines: `Only ${item.available} pieces of line ${index + 1} are available.`,
      };
    }
  }
  const chosen = lines.map((item) => item.batchId);
  if (new Set(chosen).size !== chosen.length) {
    errors.lines = "The same batch is on two lines. Use one line.";
  }
  return errors;
}
