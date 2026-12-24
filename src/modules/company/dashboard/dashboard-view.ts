import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { movementLabels } from "../inventory/inventory-calc";
import type { TReorderSuggestion } from "../purchase-orders/purchase-orders.types";
import type { TTransferSuggestion } from "../transfers/transfers.types";
import type {
  TApprovalItem,
  TDashboardStat,
  TDashboardSuggestion,
  TManagementDashboard,
  TMovementRow,
  TSpaceRow,
  TStockFlowDay,
} from "./dashboard.types";

export function buildStats(data: TManagementDashboard): TDashboardStat[] {
  const { counts } = data;
  return [
    {
      id: "stock-value",
      label: "Stock value",
      value: formatMoney(data.stockValue),
      hint: `Sales in the last 30 days: ${formatMoney(data.salesLast30Days)}`,
      segment: "inventory",
      isProblem: false,
    },
    {
      id: "shop-due",
      label: "Shops owe you",
      value: formatMoney(data.shopDue),
      hint: data.supplierDue ? `You owe suppliers ${formatMoney(data.supplierDue)}` : "Open bills",
      segment: "customers",
      isProblem: false,
    },
    {
      id: "to-ship",
      label: "Orders waiting",
      value: String(counts.salesOrdersPending),
      hint: `${counts.outForDelivery} out for delivery`,
      segment: "sales-orders",
      isProblem: counts.salesOrdersPending > 0,
    },
    {
      id: "expiry",
      label: "Batches expiring soon",
      value: String(counts.batchesExpiringSoon),
      hint: `${counts.batchesExpired} already expired`,
      segment: "inventory",
      isProblem: counts.batchesExpiringSoon + counts.batchesExpired > 0,
    },
  ];
}

// What waits for the user to decide. The server sends counts, not the records, so each item opens
// the page that lists them.
export function buildApprovals(data: TManagementDashboard): TApprovalItem[] {
  const { counts } = data;
  const items: TApprovalItem[] = [];
  if (counts.purchaseOrdersWaitingForApproval > 0) {
    items.push({
      id: "purchase-orders",
      kind: "Purchase orders",
      title: `${counts.purchaseOrdersWaitingForApproval} waiting for approval`,
      segment: "purchase-orders",
    });
  }
  if (counts.countsToApprove > 0) {
    items.push({
      id: "counts",
      kind: "Stock counts",
      title: `${counts.countsToApprove} with differences to decide`,
      segment: "stock-adjustments",
    });
  }
  if (counts.lateArrivals > 0) {
    items.push({
      id: "late",
      kind: "Late deliveries",
      title: `${counts.lateArrivals} purchase orders are past their promised date`,
      segment: "receiving",
    });
  }
  return items;
}

export function buildStockFlow(data: TManagementDashboard): TStockFlowDay[] {
  return data.stockFlow.map((day) => ({
    label: formatDate(day.date).replace(/ \d{4}$/, ""),
    received: day.piecesReceived,
    shipped: day.piecesShipped,
  }));
}

export function buildSpace(data: TManagementDashboard): TSpaceRow[] {
  return data.warehouses.map((warehouse) => {
    const share = warehouse.shelvesTotal
      ? Math.round((warehouse.shelvesUsed / warehouse.shelvesTotal) * 100)
      : 0;
    return {
      id: warehouse.id,
      name: warehouse.name,
      value: `${share}%`,
      share,
      detail: `${warehouse.shelvesUsed} of ${warehouse.shelvesTotal} shelves in use · stock ${formatMoney(warehouse.stockValue)}`,
    };
  });
}

export function buildMovements(data: TManagementDashboard): TMovementRow[] {
  return data.recentMovements.map((movement) => ({
    id: movement.id,
    time: new Date(movement.createdAt).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Dhaka",
    }),
    type: movementLabels[movement.movementType],
    product: movement.product.name,
    shelf: movement.shelf.code,
    change: movement.quantityDelta,
    by: movement.createdBy?.name ?? "System",
  }));
}

// The first reorder and the first transfer suggestion, worked out by the server from sales.
export function buildSuggestions(
  reorder: TReorderSuggestion | undefined,
  transfer: TTransferSuggestion | undefined,
): TDashboardSuggestion[] {
  const items: TDashboardSuggestion[] = [];
  if (reorder) {
    items.push({
      id: "reorder",
      label: "Stockout risk",
      title: `${reorder.product.name} in ${reorder.warehouse.name}`,
      detail:
        reorder.daysLeft === null
          ? `Not enough sales yet to say. ${reorder.available} available.`
          : `About ${reorder.daysLeft} days left at ${reorder.averageDailySales} a day. ${reorder.supplier?.name ?? "The supplier"} needs ${reorder.leadTimeDays} days to deliver.`,
      actionLabel: "Review purchase orders",
      segment: "purchase-orders",
    });
  }
  if (transfer) {
    items.push({
      id: "transfer",
      label: "Transfer suggestion",
      title: `Move ${transfer.suggestedQuantity} of ${transfer.product.name} to ${transfer.toWarehouse.name}`,
      detail: `Batch ${transfer.batch.batchNumber} sells ${transfer.dailySalesTo} a day in ${transfer.toWarehouse.name} and ${transfer.dailySalesFrom} a day in ${transfer.fromWarehouse.name}.`,
      actionLabel: "Open transfers",
      segment: "transfers",
    });
  }
  return items;
}
