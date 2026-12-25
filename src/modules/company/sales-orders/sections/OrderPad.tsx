"use client";

import { Check, TriangleAlert, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Avatar } from "@/components/Avatar";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { FormError } from "@/components/form/FormField";
import { Link } from "@/components/navigation/Link";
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
  type TPadRow,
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
import { PadProduct } from "./PadProduct";
import { ProductGrid } from "./ProductGrid";
import { ShopDrawer } from "./ShopDrawer";

type TOrderPadProps = {
  base: string;
  initialShopId: string;
  initialProductId: string;
};

type TPanel = "shop" | "delivery" | "lines" | null;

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
  const [isGrid, setGrid] = useState(false);
  const [panel, setPanel] = useState<TPanel>(initialShopId ? null : "shop");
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
    setGrid(false);
    setPanel(null);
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

  const delivery = [
    wanted ? `Bring it on ${formatWeekday(wanted)}` : "No day asked",
    isManager && discount.value && !reduced.error ? `${formatMoney(reduced.amount)} off` : "",
  ]
    .filter(Boolean)
    .join(". ");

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
      <ShowIf condition={rows.length > 1 || (!!discount.value && !reduced.error)}>
        <p className="flex items-center justify-between text-title-md">
          <span>Total</span>
          <span className="tabular-nums">{formatMoney(reduced.total)}</span>
        </p>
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
    <div className="flex flex-col gap-4 max-md:fixed max-md:inset-0 max-md:z-45 max-md:overflow-y-auto max-md:bg-surface-soft max-md:p-4">
      <h1 className="sr-only">New order</h1>
      <Link
        href={`${base}/sales-orders`}
        className="flex h-10 w-fit shrink-0 items-center gap-2 text-title-sm font-semibold md:hidden"
      >
        <X className="size-5" aria-hidden="true" />
        Close the order
      </Link>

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
        <Panel>
          <EmptyState
            title="Who is the order for?"
            description="Choose the shop first."
            action={<BaseButton onClick={() => setPanel("shop")}>Choose a shop</BaseButton>}
          />
        </Panel>
      ) : isGrid ? (
        <div className="grid items-start gap-5 lg:grid-cols-3">
          <ProductGrid
            warehouseId={warehouseId}
            rows={rows}
            onSet={setPieces}
            onOpen={select}
            onDone={() => setGrid(false)}
          />
          <Panel className="sticky bottom-0 z-10 flex flex-col gap-4 p-4 max-lg:shadow-float sm:p-6 lg:top-24 lg:bottom-auto">
            <div className="max-lg:hidden">
              <ShopSummary
                shop={shop}
                warehouseName={warehouseName}
                wanted={wanted}
                onShop={() => setPanel("shop")}
                onDelivery={() => setPanel("delivery")}
              />
            </div>
            <div className="max-lg:hidden">
              <OrderLines rows={rows} onSelect={select} onRemove={remove} />
            </div>
            <p className="flex items-center justify-between gap-3 border-t border-hairline-soft pt-4">
              <span className="text-title-md">Total</span>
              <span className="text-display-sm tabular-nums">{formatMoney(reduced.total)}</span>
            </p>
            <CreditLine shop={shop} total={reduced.total} />
            <FormError message={formError} />
            <BaseButton size="lg" onClick={save} isLoading={create.isPending}>
              Save order
            </BaseButton>
          </Panel>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-3">
          <PadProduct
            shop={shop}
            delivery={delivery}
            warehouseName={warehouseName}
            rows={rows}
            active={active}
            onShop={() => setPanel("shop")}
            onDelivery={() => setPanel("delivery")}
            onFind={() => setGrid(true)}
            onSelect={select}
            onRemove={remove}
            onLines={() => setPanel("lines")}
          />
          <NumberPad
            key={active?.productId ?? "none"}
            row={active}
            isManager={isManager}
            buyingPrice={buyingPrice.data}
            onLine={(next) => active && patchLine(active.productId, next)}
          >
            {saveArea}
          </NumberPad>
        </div>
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
      <LinesDrawer
        isOpen={panel === "lines"}
        rows={rows}
        onClose={() => setPanel(null)}
        onSelect={select}
        onRemove={remove}
        onFind={() => {
          setPanel(null);
          setGrid(true);
        }}
      />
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
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Avatar name={name} className={cn("size-12", toneOf(name).ground, toneOf(name).art)} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-title-md">{name}</p>
          <p className="truncate text-body-sm text-muted">{shop?.address ?? shop?.area}</p>
        </div>
        <BaseButton variant="tertiary" size="sm" onClick={onShop}>
          Change
        </BaseButton>
      </div>
      <dl className="flex flex-col gap-1 border-t border-hairline-soft pt-3 text-body-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-muted">From</dt>
          <dd className="font-semibold">{warehouseName}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted">Wanted on</dt>
          <dd>
            <button
              type="button"
              onClick={onDelivery}
              className="cursor-pointer font-semibold underline underline-offset-4"
            >
              {wanted ? formatWeekday(wanted) : "Choose a day"}
            </button>
          </dd>
        </div>
      </dl>
    </div>
  );
}

type TLinesDrawerProps = {
  isOpen: boolean;
  rows: TPadRow[];
  onClose: () => void;
  onSelect: (productId: string) => void;
  onRemove: (productId: string) => void;
  onFind: () => void;
};

function LinesDrawer(props: TLinesDrawerProps) {
  const { isOpen, rows, onClose, onSelect, onRemove, onFind } = props;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="lines">
      <Drawer.Page id="lines" title="In this order">
        <Drawer.Body>
          <OrderLines rows={rows} onSelect={onSelect} onRemove={onRemove} />
        </Drawer.Body>
        <Drawer.Footer>
          <BaseButton variant="secondary" onClick={onFind}>
            Add another product
          </BaseButton>
          <BaseButton onClick={onClose}>Done</BaseButton>
        </Drawer.Footer>
      </Drawer.Page>
    </Drawer>
  );
}
