"use client";

import { Check, TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { PageHeader } from "@/components/PageHeader";
import { formatCount } from "@/lib/formatNumber";
import { ErrorState } from "@/components/ErrorState";
import { FormError } from "@/components/form/FormField";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { addDays, formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { addMoney, compareMoney, formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import { useWarehouseScope } from "@/modules/company/workspace-shell/warehouse-scope";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  discountOf,
  MAX_PIECES,
  newLine,
  readLine,
  type TDiscount,
  type TPadLine,
} from "../order-pad";
import type { TOrderShop, TProductLookup, TSalesOrderFormValues } from "../sales-orders.types";
import {
  useBuyingPrice,
  useCreateSalesOrder,
  useOrderShop,
  useProductLookup,
} from "../services/sales-orders.service.hooks";
import { DeliveryDrawer } from "./DeliveryDrawer";
import { NumberPad } from "./NumberPad";
import { OrderLines } from "./OrderLines";
import { ProductGrid } from "./ProductGrid";
import { ShopDrawer, ShopList } from "./ShopDrawer";

type TOrderPadProps = {
  base: string;
  initialShopId: string;
  initialProductId: string;
};

type TPanel = "shop" | "delivery" | "number" | null;

export function OrderPad(props: TOrderPadProps) {
  const { base, initialShopId, initialProductId } = props;
  const router = useRouter();
  const { role } = useWorkspaceSession();
  const scope = useWarehouseScope();
  const isManager = role !== "staff";

  const [shopId, setShopId] = useState(initialShopId);
  const [lines, setLines] = useState<TPadLine[]>(
    initialProductId ? [newLine(initialProductId)] : [],
  );
  const [activeId, setActiveId] = useState(initialProductId);
  // Products found by searching, which the first page of the list may not hold.
  const [picked, setPicked] = useState<Record<string, TProductLookup>>({});
  const [panel, setPanel] = useState<TPanel>(null);
  const [chosenWarehouse, setChosenWarehouse] = useState("");
  const [wanted, setWanted] = useState(() => addDays(todayInDhaka(), 1));
  const [discount, setDiscount] = useState<TDiscount>({ type: "AMOUNT", value: "" });
  const [formError, setFormError] = useState("");
  const sent = useRef<{ body: string; key: string } | null>(null);

  const shopQuery = useOrderShop(shopId);
  const shop = shopQuery.data;
  const mayUse = (id?: string) => scope.warehouses.some((item) => item.id === id);
  // The person's choice, then the shop's warehouse, then the one in the top bar.
  const warehouseId =
    [chosenWarehouse, shop?.homeWarehouse?.id, scope.warehouseId].find(mayUse) ??
    scope.warehouses[0]?.id ??
    "";
  const warehouseName = scope.warehouses.find((item) => item.id === warehouseId)?.name ?? "";
  const lookup = useProductLookup(warehouseId);
  const create = useCreateSalesOrder();

  const products = new Map(Object.entries(picked));
  for (const product of lookup.data ?? []) products.set(product.id, product);
  const rows = lines.flatMap((line) => {
    const product = products.get(line.productId);
    return product ? [readLine(line, product)] : [];
  });
  const active = rows.find((row) => row.productId === activeId) ?? rows.at(-1);
  const buyingPrice = useBuyingPrice(active?.productId ?? "", isManager);
  const subtotal = addMoney("0", ...rows.map((row) => row.total));
  const reduced = discountOf(subtotal, discount);

  const changeLines = (next: (current: TPadLine[]) => TPadLine[]) => {
    setLines(next);
    setFormError("");
  };
  const patchLine = (productId: string, next: Partial<TPadLine>) =>
    changeLines((current) =>
      current.map((line) => (line.productId === productId ? { ...line, ...next } : line)),
    );
  const remove = (productId: string) =>
    changeLines((current) => current.filter((line) => line.productId !== productId));
  const select = (productId: string) => {
    setActiveId(productId);
    setPanel("number");
  };
  const setPieces = (product: TProductLookup, pieces: number) => {
    if (pieces < 1) return remove(product.id);
    setPicked((current) => ({ ...current, [product.id]: product }));
    setActiveId(product.id);
    const next = { typed: String(Math.min(pieces, MAX_PIECES)), isCartons: false };
    changeLines((current) =>
      current.some((line) => line.productId === product.id)
        ? current.map((line) => (line.productId === product.id ? { ...line, ...next } : line))
        : [...current, { ...newLine(product.id), ...next }],
    );
  };

  const save = () => {
    setFormError("");
    if (!shopId) return setPanel("shop");
    if (!warehouseId) return setFormError("You have no warehouse to send from. Ask your owner.");
    if (rows.length === 0) return setFormError("Add at least one product.");
    const wrong = rows.find((row) => row.pieces === 0 || row.pieces > MAX_PIECES);
    if (wrong) {
      select(wrong.productId);
      return setFormError(`Type how many ${wrong.product.name}, at most 1,000,000.`);
    }
    if (rows.some((row) => row.priceError) || (isManager && reduced.error)) {
      return setFormError("Check the price and the discount.");
    }
    const values: TSalesOrderFormValues = {
      shopId,
      warehouseId,
      requestedDeliveryDate: wanted || undefined,
      ...(isManager && discount.value
        ? { discountType: discount.type, discountValue: discount.value }
        : {}),
      lines: rows.map((row) => ({
        productId: row.productId,
        quantityOrdered: row.pieces,
        ...(isManager && compareMoney(row.unitPrice, row.product.sellingPrice) !== 0
          ? { unitSellingPrice: row.unitPrice }
          : {}),
      })),
    };
    // A second press of the same order carries the same key, so it makes one order only.
    const body = JSON.stringify(values);
    if (sent.current?.body !== body) sent.current = { body, key: crypto.randomUUID() };

    create.mutate(
      { values, idempotencyKey: sent.current.key },
      {
        onSuccess: (order) => {
          toast.success(`${order.soNumber} is saved.`);
          router.push(`${base}/sales-orders/${order.id}`);
        },
        onError: (error) => {
          const [field, message] = Object.entries(toFieldErrors(error))[0] ?? [];
          const line = rows[Number(field?.match(/^lines\.(\d+)\./)?.[1] ?? -1)];
          const fallback = isApiError(error)
            ? error.message
            : "Nothing was saved. Please try again.";
          setFormError(
            message ? [line?.product.name, message].filter(Boolean).join(": ") : fallback,
          );
        },
      },
    );
  };

  const saveArea = (
    <>
      <p className="mt-auto text-center text-body-sm text-muted">
        {warehouseName || "The warehouse"} sends the goods. A manager confirms first.
      </p>
      <ShowIf condition={isManager && rows.length > 0}>
        <BaseButton variant="tertiary" size="sm" onClick={() => setPanel("delivery")}>
          {discount.value ? "Change the discount" : "Add a discount"}
        </BaseButton>
      </ShowIf>

      <CreditLine shop={shop} total={reduced.total} />
      <FormError message={formError} />
      {/* The button stays in reach on a phone while the keypad scrolls. */}
      <div className="flex flex-col max-md:sticky max-md:bottom-0 max-md:bg-canvas max-md:py-3">
        <BaseButton size="lg" onClick={save} isLoading={create.isPending}>
          Save order
        </BaseButton>
      </div>
    </>
  );

  const isLoading =
    scope.isLoading ||
    (shopId !== "" && shopQuery.isPending) ||
    (warehouseId !== "" && lookup.isPending);
  const failed = shopQuery.error ?? lookup.error;

  return (
    // On a phone this is a full screen that scrolls: its cards must keep their height, not shrink.
    <div className="flex flex-col gap-4 max-md:fixed max-md:inset-0 max-md:z-45 max-md:overflow-y-auto max-md:bg-surface-soft max-md:p-4 max-md:*:shrink-0">
      <PageHeader
        title="New sales order"
        crumbs={[{ label: "Sales orders", href: `${base}/sales-orders` }]}
      />

      {failed ? (
        <Panel>
          <ErrorState
            error={failed}
            message={isApiError(failed) ? failed.message : undefined}
            onRetry={() => (shopQuery.error ? shopQuery.refetch() : lookup.refetch())}
          />
          <ShowIf condition={!!shopQuery.error}>
            <div className="flex justify-center pb-6">
              <BaseButton variant="secondary" onClick={() => setPanel("shop")}>
                Choose another shop
              </BaseButton>
            </div>
          </ShowIf>
        </Panel>
      ) : isLoading ? (
        <div className="grid gap-5 lg:grid-cols-3" aria-busy="true" aria-label="Loading the order">
          <Skeleton className="h-40 rounded-md md:h-96 lg:col-span-2" />
          <Skeleton className="h-96 rounded-md" />
        </div>
      ) : !shopId ? (
        <Panel className="overflow-hidden">
          <div className="bg-primary text-on-primary">
            <div className="flex items-center justify-between gap-3 p-8">
              <div>
                <p>New order</p>
                <h2 className="text-3xl font-semibold">Who is it for?</h2>
                <p className="text-body-sm">Press the shop you are standing in.</p>
              </div>
              <TruckMark
                first="fill-canvas"
                second="fill-ink"
                wheel="stroke-ink"
                className="w-40 sm:w-52"
              />
            </div>
            <div className="road h-4" />
          </div>
          <div className="p-6">
            <ShopList
              isGrid
              chosenId={shopId}
              onChoose={(id) => {
                setShopId(id);
                setFormError("");
              }}
            />
          </div>
        </Panel>
      ) : (
        <>
          <Panel className="p-4">
            <ShopSummary
              shop={shop}
              warehouseName={warehouseName}
              wanted={wanted}
              onShop={() => setPanel("shop")}
              onDelivery={() => setPanel("delivery")}
            />
          </Panel>
          <div className="grid items-stretch gap-4 lg:grid-cols-3">
            <ProductGrid
              warehouseId={warehouseId}
              warehouseName={warehouseName}
              rows={rows}
              onSet={setPieces}
              onOpen={select}
              onLine={patchLine}
            />
            <Panel className="flex flex-col overflow-hidden">
              <div className="bg-primary text-on-primary">
                <div className="flex items-center justify-between gap-2 p-5">
                  <div>
                    <p>Your order</p>
                    <p className="text-3xl font-semibold">{formatMoney(reduced.total)}</p>
                    <p className="text-body-sm">
                      {rows.length} products,{" "}
                      {formatCount(rows.reduce((sum, row) => sum + row.pieces, 0))} pieces
                    </p>
                  </div>
                  <TruckMark
                    first="fill-canvas"
                    second="fill-ink"
                    wheel="stroke-ink"
                    className="w-28"
                  />
                </div>
                <div className="road h-4" />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-4">
                <OrderLines
                  rows={rows}
                  onSelect={select}
                  onRemove={remove}
                  onPrice={isManager ? (id, price) => patchLine(id, { price }) : undefined}
                />
                {saveArea}
              </div>
            </Panel>
          </div>
        </>
      )}

      <ShopDrawer
        isOpen={panel === "shop"}
        chosenId={shopId}
        onClose={() => setPanel(null)}
        onChoose={(next) => {
          setShopId(next);
          setFormError("");
          setPanel(null);
        }}
      />
      <DeliveryDrawer
        isOpen={panel === "delivery"}
        wanted={wanted}
        warehouseId={warehouseId}
        warehouses={scope.warehouses}
        discount={isManager ? discount : null}
        discountError={reduced.error}
        onWanted={setWanted}
        onWarehouse={setChosenWarehouse}
        onDiscount={(next) => {
          setDiscount(next);
          setFormError("");
        }}
        onClose={() => setPanel(null)}
      />
      <Drawer
        open={panel === "number"}
        onOpenChange={(open) => !open && setPanel(null)}
        initialPageId="number"
      >
        <Drawer.Page id="number" title={active?.product.name ?? "Quantity"}>
          <Drawer.Body>
            <NumberPad
              key={active?.productId ?? "none"}
              row={active}
              isManager={isManager}
              buyingPrice={buyingPrice.data}
              onLine={(next) => active && patchLine(active.productId, next)}
            >
              <BaseButton onClick={() => setPanel(null)}>Done</BaseButton>
            </NumberPad>
          </Drawer.Body>
        </Drawer.Page>
      </Drawer>
    </div>
  );
}

// Whether this order keeps the shop inside its credit limit.
function CreditLine(props: { shop?: TOrderShop; total: string }) {
  const { shop, total } = props;
  if (!shop || compareMoney(total, "0") === 0) return null;
  const isOver = compareMoney(addMoney(shop.due, total), shop.creditLimit) > 0;
  const Icon = isOver ? TriangleAlert : Check;

  return (
    <p className={cn("flex gap-2 text-body-sm", isOver ? "text-warning" : "text-muted")}>
      <Icon
        className={cn("mt-0.5 size-4 shrink-0", !isOver && "text-success")}
        aria-hidden="true"
      />
      <span>
        {isOver ? "Over" : "Within"} the credit of {formatMoney(shop.creditLimit)}
        {isOver ? ". A manager must give a reason to confirm it." : ""}
      </span>
    </p>
  );
}

type TShopSummaryProps = {
  shop?: TOrderShop;
  warehouseName: string;
  wanted: string;
  onShop: () => void;
  onDelivery: () => void;
};

function ShopSummary(props: TShopSummaryProps) {
  const { shop, warehouseName, wanted, onShop, onDelivery } = props;
  const name = shop?.name ?? "";

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <ShopArt awning={toneOf(name).art} className="w-20" />
        <div>
          <p className="text-display-md">{name}</p>
          <p className="text-body-sm text-muted">{shop?.address ?? shop?.area}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <p className="text-caption-sm text-muted">From</p>
          <p className="font-semibold">{warehouseName}</p>
        </div>
        <div>
          <p className="text-caption-sm text-muted">Bring it on</p>
          <p className="font-semibold">{wanted ? formatWeekday(wanted) : "Choose a day"}</p>
        </div>
        <BaseButton variant="secondary" onClick={onDelivery}>
          Change delivery
        </BaseButton>
        <BaseButton variant="secondary" onClick={onShop}>
          Change shop
        </BaseButton>
      </div>
    </div>
  );
}
