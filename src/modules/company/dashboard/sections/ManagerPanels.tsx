import { Package, Truck, Warehouse } from "lucide-react";
import { ProductTile } from "@/components/art/ProductTile";
import { ShopArt } from "@/components/art/ShopArt";
import { Link } from "@/components/navigation/Link";
import { ProgressBar } from "@/components/ProgressBar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { formatDayMonth } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import type { TDashboardBoard, TManagementDashboard } from "../dashboard.types";
import { BoardPanel } from "./BoardPanel";

type TManagerPanelsProps = {
  figures: TManagementDashboard;
  board: TDashboardBoard;
  base: string;
};

// Use the manager's scoped dashboard figures; a shelf or amount is never inferred from the board.
export function ManagerPanels(props: TManagerPanelsProps) {
  const { figures, board, base } = props;
  const rows = figures.stockFlow.slice(-7);
  const max = Math.max(1, ...rows.flatMap((row) => [row.piecesReceived, row.piecesShipped]));
  return (
    <>
      <div className="grid items-start gap-5 @5xl:grid-cols-2">
        <BoardPanel title="Pieces in and out, last 7 days">
          <div className="flex flex-wrap items-center gap-4 px-5 text-body-sm text-muted">
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-xs bg-primary" />
              Received
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-xs bg-ink" />
              Shipped
            </span>
          </div>
          <NoResultFoundWrapper data={rows} icon={Package} title="No stock movement yet">
            <ul className="flex flex-col gap-4 p-5">
              {rows.map((row) => (
                <li className="grid grid-cols-4 items-center gap-3" key={row.date}>
                  <span className="text-body-sm text-muted">{formatDayMonth(row.date)}</span>
                  <div className="col-span-3 flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <ProgressBar
                        label="Pieces received"
                        value={row.piecesReceived}
                        max={max}
                        tone="primary"
                      />
                      <span className="w-14 shrink-0 text-right text-body-sm tabular-nums">
                        {formatCount(row.piecesReceived)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <ProgressBar label="Pieces shipped" value={row.piecesShipped} max={max} />
                      <span className="w-14 shrink-0 text-right text-body-sm tabular-nums">
                        {formatCount(row.piecesShipped)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </BoardPanel>
        <ManagerWaiting figures={figures} board={board} base={base} />
      </div>
      <div className="grid gap-5 @5xl:grid-cols-2">
        <BoardPanel title="Warehouses" count={figures.warehouses.length}>
          <NoResultFoundWrapper
            data={figures.warehouses}
            icon={Warehouse}
            title="No assigned warehouses"
          >
            <ul className="flex flex-col gap-4 px-5 pb-5">
              {figures.warehouses.map((warehouse) => (
                <li key={warehouse.id} className="rounded-md p-4 shadow-card">
                  <Link
                    className="flex flex-wrap items-baseline justify-between gap-3 hover:underline"
                    href={`${base}/warehouses/${warehouse.id}`}
                  >
                    <span className="font-semibold">{warehouse.name}</span>
                    <span className="text-fact">{formatMoney(warehouse.stockValue)}</span>
                  </Link>
                  <p className="mb-2 mt-3 text-body-sm text-muted">
                    {formatCount(warehouse.shelvesUsed)} of {formatCount(warehouse.shelvesTotal)}{" "}
                    shelves in use
                  </p>
                  <ProgressBar
                    label="Shelves in use"
                    value={warehouse.shelvesUsed}
                    max={warehouse.shelvesTotal}
                    tone="primary"
                  />
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </BoardPanel>
        <BoardPanel title="Low stock" count={figures.counts.lowStock} isCountUrgent>
          <NoResultFoundWrapper
            data={board.lowProducts}
            icon={Package}
            title="No low-stock products shown"
          >
            <ul className="flex flex-col gap-2 px-5 pb-5">
              {board.lowProducts.map((row) => (
                <li key={row.id}>
                  <Link
                    href={`${base}/inventory/${row.id}`}
                    className="flex items-center gap-3 rounded-md p-3 shadow-card hover:bg-surface-soft"
                  >
                    <ProductTile
                      name={row.name}
                      category={row.category ?? undefined}
                      className="size-12"
                    />
                    <span className="flex-1 text-title-sm">{row.name}</span>
                    <span className="whitespace-nowrap text-primary-text">
                      {formatCount(row.onHand)} on hand
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </BoardPanel>
      </div>
    </>
  );
}

function ManagerWaiting(props: TManagerPanelsProps) {
  const { figures, board, base } = props;
  const pending = board.openShopOrders.items.filter((order) => order.status === "PENDING");
  const { salesOrdersPending, lateArrivals, countsToApprove } = figures.counts;
  return (
    <BoardPanel
      title="Waiting for you"
      count={salesOrdersPending + lateArrivals + countsToApprove}
      isCountUrgent
    >
      <div className="flex flex-col gap-3 px-5 pb-5">
        <NoResultFoundWrapper
          data={pending}
          fallback={
            <div className="rounded-md bg-surface-soft p-4 text-body-sm">
              {salesOrdersPending === 0
                ? "All done. 0 orders to confirm."
                : "Open the sales orders list to see the waiting orders."}
            </div>
          }
        >
          <ul className="flex flex-col gap-2">
            {pending.map((order) => (
              <li
                key={order.id}
                className="flex flex-wrap items-center gap-3 rounded-md p-3 shadow-card"
              >
                <ShopArt className="w-12 shrink-0" awning={toneOf(order.shop.name).art} />
                <div className="min-w-0 grow basis-40">
                  <p className="text-title-sm">{order.shop.name}</p>
                  <p className="text-body-sm text-muted">
                    {order.soNumber} · {formatCount(order.pieces)} pieces ·{" "}
                    {formatMoney(order.totalAmount)}
                  </p>
                </div>
                <BaseButton asChild size="sm" className="ml-auto">
                  <Link href={`${base}/sales-orders/${order.id}`}>Check and confirm</Link>
                </BaseButton>
              </li>
            ))}
          </ul>
        </NoResultFoundWrapper>
        <BaseButton asChild variant="secondary" size="sm">
          <Link href={`${base}/sales-orders?show=PENDING`}>See all orders to confirm</Link>
        </BaseButton>
        <Link
          href={`${base}/receiving`}
          className="flex items-center justify-between gap-3 rounded-md p-3 shadow-card hover:bg-surface-soft"
        >
          <span className="flex items-center gap-2">
            <Truck className="size-5 text-muted" />
            Late deliveries
          </span>
          <span className="text-title-md tabular-nums">{formatCount(lateArrivals)}</span>
        </Link>
        <Link
          href={`${base}/stock-adjustments`}
          className="flex items-center justify-between gap-3 rounded-md p-3 shadow-card hover:bg-surface-soft"
        >
          <span>Counts to approve</span>
          <span className="text-title-md tabular-nums">{formatCount(countsToApprove)}</span>
        </Link>
      </div>
    </BoardPanel>
  );
}
