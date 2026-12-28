"use client";

import { TruckMark } from "@/components/art/TruckMark";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { Avatar } from "@/components/Avatar";
import { StateFrame } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { FormError } from "@/components/form/FormField";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { addDays, todayInDhaka } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import { useSupplier } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { newLine, readLine, totalOf, type TBasket, type TShelfProduct } from "../basket";
import { canApproveOrder } from "../purchase-order-status";
import type { TPurchaseOrderDetail, TPurchaseOrderFormValues } from "../purchase-orders.types";
import { useProductLookup, useSaveOrder } from "../services/purchase-orders.service.hooks";
import { OrderBasket, type TLineErrors } from "./OrderBasket";
import { ProductShelf } from "./ProductShelf";
import { SupplierDrawer } from "./SupplierDrawer";

type TOrderFormProps = {
  base: string;
  initial: TBasket;
  // The order this one changes or copies.
  source?: TPurchaseOrderDetail;
  orderId?: string;
};

export function OrderForm(props: TOrderFormProps) {
  const { base, initial, source, orderId } = props;
  const router = useRouter();
  const { role, membership } = useWorkspaceSession();
  const [basket, setBasket] = useState(initial);
  const [isChoosing, setChoosing] = useState(initial.supplierId === "");
  const [isBasketOpen, setBasketOpen] = useState(false);
  const [asked, setAsked] = useState<"draft" | "continue" | null>(null);
  const [showsProblems, setShowsProblems] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const sent = useRef<{ body: string; key: string } | null>(null);

  const warehouses = useWarehouses();
  const openWarehouses = (warehouses.data ?? []).filter((warehouse) => warehouse.isActive);
  const warehouseId = basket.warehouseId || (openWarehouses[0]?.id ?? "");
  const supplier = useSupplier(basket.supplierId, basket.supplierId !== "");
  const lookup = useProductLookup(warehouseId);
  const save = useSaveOrder();

  const products = new Map<string, TShelfProduct>();
  for (const item of source?.items ?? []) {
    products.set(item.product.id, { ...item.product, cartonSize: 1 });
  }
  for (const product of lookup.data ?? []) products.set(product.id, product);
  const sold = (supplier.data?.products ?? []).map((product) => {
    const known = { cartonSize: 1, ...products.get(product.id), ...product };
    products.set(product.id, known);
    return known;
  });

  const lines = basket.lines.map((line) => readLine(line, products.get(line.productId)));
  const total = totalOf(lines);
  const pieces = lines.reduce((sum, line) => sum + line.pieces, 0);
  const today = todayInDhaka();
  const wanted = basket.wanted ?? (supplier.data ? addDays(today, supplier.data.leadTimeDays) : "");
  const limit = membership.permissions.approvalLimitAmount;
  const needsOwner =
    lines.length > 0 &&
    !canApproveOrder({
      role,
      canApprovePo: membership.permissions.canApprovePo,
      approvalLimit: limit,
      total,
    });

  const change = (next: Partial<TBasket>) => {
    setBasket((current) => ({ ...current, ...next }));
    setServerErrors({});
    setFormError("");
  };
  const lineErrors: TLineErrors[] = lines.map((line, index) => ({
    quantity:
      (showsProblems ? line.quantityError : "") ||
      (serverErrors[`lines.${index}.quantityOrdered`] ?? ""),
    price:
      (showsProblems ? line.priceError : "") ||
      (serverErrors[`lines.${index}.unitBuyingPrice`] ?? ""),
  }));

  const submit = (then: "draft" | "continue") => {
    setFormError("");
    if (!basket.supplierId) return setChoosing(true);
    if (!warehouseId) return setFormError("Choose where the goods go.");
    if (lines.length === 0) return setFormError("Add at least one product.");
    if (lines.some((line) => line.quantityError || line.priceError)) {
      setShowsProblems(true);
      setFormError("Check the quantity and the price of your lines.");
      setBasketOpen(true);
      return;
    }
    const values: TPurchaseOrderFormValues = {
      supplierId: basket.supplierId,
      warehouseId,
      requestedDeliveryDate: wanted || undefined,
      notes: basket.notes.trim() || null,
      lines: lines.map((line) => ({
        productId: line.productId,
        quantityOrdered: line.pieces,
        unitBuyingPrice: line.price.trim(),
      })),
    };
    // A second press of the same order carries the same key, so it makes one order only.
    const body = JSON.stringify(values);
    if (sent.current?.body !== body) sent.current = { body, key: crypto.randomUUID() };

    setAsked(then);
    save.mutate(
      { orderId, values, idempotencyKey: sent.current.key },
      {
        onSuccess: (order) => {
          toast.success(`${order.poNumber} is saved as a draft.`);
          const send = then === "continue" ? "?send=1" : "";
          router.push(`${base}/purchase-orders/${order.id}${send}`);
        },
        onError: (error) => {
          const fields = toFieldErrors(error);
          setServerErrors(fields);
          setFormError(
            Object.values(fields)[0] ??
              (isApiError(error) ? error.message : "Nothing was saved. Please try again."),
          );
        },
      },
    );
  };

  const saveButtons = (
    <>
      <BaseButton
        variant="secondary"
        onClick={() => submit("draft")}
        isLoading={save.isPending && asked === "draft"}
        disabled={save.isPending}
      >
        Save draft
      </BaseButton>
      <BaseButton
        onClick={() => submit("continue")}
        isLoading={save.isPending && asked === "continue"}
        disabled={save.isPending}
      >
        Save and continue
      </BaseButton>
    </>
  );

  const basketPanel = (
    <OrderBasket
      lines={lines}
      errors={lineErrors}
      pieces={pieces}
      total={total}
      notes={basket.notes}
      needsOwner={needsOwner}
      limit={role === "manager" && membership.permissions.canApprovePo ? limit : null}
      onNotes={(notes) => change({ notes })}
      onLine={(productId, next) =>
        change({
          lines: basket.lines.map((line) =>
            line.productId === productId ? { ...line, ...next } : line,
          ),
        })
      }
      onRemove={(productId) =>
        change({ lines: basket.lines.filter((line) => line.productId !== productId) })
      }
    />
  );

  const title = orderId ? `Change ${source?.poNumber ?? "the order"}` : "New purchase order";

  // Without the supplier and the warehouses nothing can be ordered.
  const loadError =
    (warehouses.data ? null : warehouses.error) ?? (supplier.data ? null : supplier.error);
  const isForbidden = [loadError, lookup.error].some(
    (error) => isApiError(error) && error.kind === "forbidden",
  );
  if (isForbidden) {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }
  if (loadError) {
    return (
      <Panel>
        <ErrorState
          error={loadError}
          onRetry={() => {
            warehouses.refetch();
            if (basket.supplierId) supplier.refetch();
          }}
        />
      </Panel>
    );
  }

  return (
    <>
      <PageHeader
        title={title}
        crumbs={[{ label: "Purchase orders", href: `${base}/purchase-orders` }]}
        actions={basket.supplierId ? saveButtons : undefined}
      />
      <FormError message={formError} />

      {basket.supplierId ? (
        <Panel className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center">
          {supplier.data ? (
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Avatar
                name={supplier.data.name}
                className={cn(
                  "size-11",
                  toneOf(supplier.data.name).ground,
                  toneOf(supplier.data.name).art,
                )}
              />
              <div className="min-w-0">
                <p className="truncate text-title-md">{supplier.data.name}</p>
                <p className="text-body-sm text-muted">
                  {supplier.data.phone ?? "No phone"}, delivers in {supplier.data.leadTimeDays} days
                </p>
              </div>
            </div>
          ) : (
            <Skeleton className="h-11 flex-1 rounded-md" />
          )}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="sm:w-56">
              <label htmlFor="order-warehouse" className="mb-1 block text-caption-sm font-semibold">
                Deliver to
              </label>
              <Select
                id="order-warehouse"
                value={warehouseId}
                onChange={(event) => change({ warehouseId: event.target.value })}
              >
                {openWarehouses.map((warehouse) => (
                  <option key={warehouse.id} value={warehouse.id}>
                    {warehouse.name} ({warehouse.code})
                  </option>
                ))}
              </Select>
            </div>
            <div className="sm:w-52">
              <label htmlFor="order-wanted" className="mb-1 block text-caption-sm font-semibold">
                Wanted by
              </label>
              <Input
                type="date"
                id="order-wanted"
                value={wanted}
                min={today}
                onChange={(event) => change({ wanted: event.target.value })}
              />
            </div>
            <BaseButton variant="secondary" onClick={() => setChoosing(true)}>
              Change supplier
            </BaseButton>
          </div>
        </Panel>
      ) : (
        <Panel className="overflow-hidden">
          <div className="bg-primary">
            <div className="flex h-48 items-end justify-center gap-8 p-5 pb-0">
              <TruckMark
                first="fill-canvas"
                second="fill-ink"
                wheel="stroke-ink"
                className="w-52"
              />
              <EmptyRack />
            </div>
            <div className="road h-4" />
          </div>
          <StateFrame
            mark={null}
            className="min-h-0"
            title="Who do you order from?"
            description="Choose a supplier to see what they sell to you."
            action={<BaseButton onClick={() => setChoosing(true)}>Choose a supplier</BaseButton>}
          />
        </Panel>
      )}

      <ShowIf condition={basket.supplierId !== ""}>
        <div className="grid items-start gap-5 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <ProductShelf
              supplier={supplier}
              sold={sold}
              isStockPending={lookup.isPending}
              warehouseId={warehouseId}
              warehouseName={
                openWarehouses.find((warehouse) => warehouse.id === warehouseId)?.name ??
                "this warehouse"
              }
              lines={lines}
              onAdd={(product) =>
                change({ lines: [...basket.lines, newLine(product.id, product)] })
              }
              onLine={(productId, next) =>
                change({
                  lines: basket.lines.map((line) =>
                    line.productId === productId ? { ...line, ...next } : line,
                  ),
                })
              }
              onRemove={(productId) =>
                change({ lines: basket.lines.filter((line) => line.productId !== productId) })
              }
            />
          </div>
          <Panel className="hidden overflow-hidden lg:sticky lg:top-24 lg:block">
            {basketPanel}
          </Panel>
        </div>
        {/* On a phone and a tablet the order is a bar at the bottom. */}
        <Panel className="sticky bottom-16 z-10 flex items-center justify-between gap-3 px-4 py-3 shadow-float lg:hidden">
          <div className="min-w-0">
            <p className="text-title-md tabular-nums">{formatMoney(total)}</p>
            <p className="truncate text-caption-sm text-muted">
              {lines.length === 1 ? "1 product" : `${lines.length} products`}, {pieces} pieces
            </p>
          </div>
          <BaseButton onClick={() => setBasketOpen(true)}>See order</BaseButton>
        </Panel>
      </ShowIf>

      <Drawer
        open={isBasketOpen}
        onOpenChange={(open) => setBasketOpen(open)}
        initialPageId="basket"
      >
        <Drawer.Page id="basket" title="Your order">
          {basketPanel}
          <FormError message={formError} />
          <Drawer.Footer>{saveButtons}</Drawer.Footer>
        </Drawer.Page>
      </Drawer>
      <SupplierDrawer
        isOpen={isChoosing}
        chosenId={basket.supplierId}
        hasLines={basket.lines.length > 0}
        onClose={() => setChoosing(false)}
        onChoose={(supplierId) => {
          if (supplierId !== basket.supplierId) change({ supplierId, lines: [], wanted: null });
          setChoosing(false);
        }}
      />
    </>
  );
}

// The rack that waits for the goods, beside the truck.
function EmptyRack() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-4 gap-2 rounded-t-sm bg-canvas p-3 pb-2 max-sm:hidden"
    >
      {Array.from({ length: 8 }, (_, slot) => (
        <span key={slot} className="size-7 rounded-xs border border-dashed border-border-strong" />
      ))}
    </div>
  );
}
