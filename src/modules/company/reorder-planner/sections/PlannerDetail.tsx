import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toFieldErrors } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import {
  PurchaseOrderFormDialog,
  type TPurchaseOrderStart,
} from "@/modules/company/purchase-orders/sections/PurchaseOrderFormDialog";
import type {
  TPurchaseOrderFormValues,
  TReorderSuggestion,
} from "@/modules/company/purchase-orders/purchase-orders.types";
import { useCreatePurchaseOrder } from "@/modules/company/purchase-orders/services/purchase-orders.service.hooks";
import {
  getOrderLimit,
  getPlannerStatus,
  getQuantityWorking,
  roundToCartons,
  SAFETY_DAYS,
  TARGET_DAYS,
} from "../reorder-planner";

type TPlannerDetailProps = {
  item: TReorderSuggestion;
};

// Shows how the numbers were reached. Mounted with a key per row, so the quantity starts from the
// suggestion every time another row is chosen.
export function PlannerDetail(props: TPlannerDetailProps) {
  const { item } = props;
  const status = getPlannerStatus(item);
  const working = getQuantityWorking(item);
  const [quantity, setQuantity] = useState(String(item.suggestedQuantity));
  const [formStart, setFormStart] = useState<TPurchaseOrderStart | null>(null);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const create = useCreatePurchaseOrder();

  const typed = Number(quantity);
  const isValid = Number.isInteger(typed) && typed > 0;
  const rounded = isValid ? roundToCartons(typed, item.cartonSize) : 0;

  const handleCreate = (values: TPurchaseOrderFormValues) => {
    create.mutate(values, {
      onSuccess: () => {
        toast.success("Draft saved", { description: item.product.name });
        setFormStart(null);
        setServerErrors({});
      },
      onError: (error) => {
        const fields = toFieldErrors(error);
        if (Object.keys(fields).length > 0) setServerErrors(fields);
        else toast.error(error.message);
      },
    });
  };

  return (
    <section
      aria-labelledby="planner-detail-heading"
      className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6"
    >
      <div className="flex flex-col gap-1">
        <h2 id="planner-detail-heading" className="text-title-md">
          {item.product.name}
        </h2>
        <p className="text-body-sm text-muted">
          {item.warehouse.name} · {item.supplier?.name ?? "No supplier"} delivers in{" "}
          {item.leadTimeDays} days
        </p>
      </div>

      {status === "NO_DATA" && (
        <p className="text-body-sm">
          This product has less than 7 days of sales, so there is not enough data to suggest an
          order yet.
        </p>
      )}
      {status === "ENOUGH" && (
        <p className="text-body-sm">
          Stock lasts {item.daysLeft ?? "many"} days, which is more than the {item.leadTimeDays}{" "}
          delivery days + {SAFETY_DAYS} safety days. No order is needed yet.
        </p>
      )}

      {status !== "NO_DATA" && (
        <dl className="flex flex-col gap-2 text-body-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">
              Days left: {formatCount(item.available)} ÷ {item.averageDailySales}
            </dt>
            <dd className="text-title-sm tabular-nums">{item.daysLeft ?? "no sales"}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Order when days left is {getOrderLimit(item)} or less</dt>
            <dd className="tabular-nums">{getOrderLimit(item)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">{TARGET_DAYS} days of sales</dt>
            <dd className="tabular-nums">{formatCount(working.targetSales)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">+ sales during the {item.leadTimeDays} delivery days</dt>
            <dd className="tabular-nums">{formatCount(working.deliverySales)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">− available stock</dt>
            <dd className="tabular-nums">{formatCount(item.available)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">− already ordered</dt>
            <dd className="tabular-nums">{formatCount(item.onOrder)}</dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-hairline pt-2">
            <dt className="text-muted">
              = {formatCount(working.raw)} pieces, in cartons of {item.cartonSize}
            </dt>
            <dd className="text-title-sm tabular-nums">{formatCount(item.suggestedQuantity)}</dd>
          </div>
        </dl>
      )}

      {item.supplier && status !== "NO_DATA" && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Label htmlFor="planner-quantity">Quantity for the draft order</Label>
            <Input
              placeholder="0"
              id="planner-quantity"
              type="number"
              min={1}
              inputMode="numeric"
              value={quantity}
              aria-invalid={!isValid ? true : undefined}
              onChange={(event) => setQuantity(event.target.value)}
            />
            {isValid && rounded !== typed && (
              <p className="text-body-sm text-muted">
                Rounded up to {formatCount(rounded)} pieces, full cartons of {item.cartonSize}.
              </p>
            )}
          </div>
          <Button
            disabled={!isValid}
            onClick={() =>
              setFormStart({
                supplierId: item.supplier?.id,
                warehouseId: item.warehouse.id,
                productId: item.product.id,
                quantity: rounded,
              })
            }
          >
            Create draft purchase order
          </Button>
          <p className="text-body-sm text-muted">
            The draft still goes through approval like any other purchase order. The planner never
            orders by itself.
          </p>
        </div>
      )}

      <PurchaseOrderFormDialog
        open={formStart !== null}
        start={formStart ?? {}}
        saving={create.isPending}
        serverErrors={serverErrors}
        onSave={handleCreate}
        onClose={() => {
          setFormStart(null);
          setServerErrors({});
        }}
      />
    </section>
  );
}
