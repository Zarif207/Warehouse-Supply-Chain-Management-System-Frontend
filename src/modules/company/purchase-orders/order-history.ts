import type { TTimeLineStep } from "@/components/TimeLine";
import { formatMoment, formatWeekday } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import type { TPurchaseOrderDetail, TStatusHistory } from "./purchase-orders.types";

// What happened to an order, oldest first: its status changes and every delivery.
export function historyOf(order: TPurchaseOrderDetail): TTimeLineStep[] {
  const changes = order.statusHistory
    // A delivery is told better by its receipt below.
    .filter((entry) => !["PARTLY_RECEIVED", "RECEIVED"].includes(entry.toStatus))
    .map((entry) => ({ at: entry.createdAt, id: entry.id, ...changeText(order, entry) }));
  const receipts = order.receipts.map((receipt) => {
    const good = receipt.items.reduce((sum, item) => sum + item.quantityGood, 0);
    const damaged = receipt.items.reduce((sum, item) => sum + item.quantityDamaged, 0);
    return {
      at: receipt.receivedAt,
      id: receipt.id,
      title: `${receipt.receivedBy.name} received ${formatCount(good + damaged)} pieces`,
      note: `${formatCount(good)} good, ${formatCount(damaged)} broken`,
    };
  });

  return [...changes, ...receipts]
    .sort((a, b) => a.at.localeCompare(b.at))
    .map(({ at, id, title, note }) => ({
      id,
      title,
      description: [note, formatMoment(at)].filter(Boolean).join(", "),
      state: "done" as const,
    }));
}

function changeText(order: TPurchaseOrderDetail, entry: TStatusHistory) {
  const supplier = order.supplier.name;
  const who = entry.changedBy?.name ?? (entry.changedBySupplierAccountId ? supplier : "StockFlow");
  const note = entry.reason ?? "";

  switch (entry.toStatus) {
    case "DRAFT":
      return entry.fromStatus === "WAITING_FOR_APPROVAL"
        ? { title: `${who} sent it back`, note }
        : { title: `${who} made the order`, note };
    case "WAITING_FOR_APPROVAL":
      return { title: "Sent for approval", note };
    case "APPROVED":
      return { title: `${who} approved it`, note };
    case "ACCEPTED": {
      const via = order.acceptedVia === "PHONE" ? "By phone" : "In the portal";
      const day = order.promisedDeliveryDate
        ? ` for ${formatWeekday(order.promisedDeliveryDate)}`
        : "";
      return { title: `${supplier} accepted`, note: `${via}${day}` };
    }
    case "DECLINED":
      return { title: `${supplier} said no`, note };
    case "CLOSED":
      return { title: `${who} closed it`, note };
    default:
      return { title: `${who} cancelled it`, note };
  }
}
