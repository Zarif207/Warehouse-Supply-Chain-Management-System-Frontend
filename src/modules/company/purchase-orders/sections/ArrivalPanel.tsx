import { PackArt } from "@/components/art/PackArt";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";
import { formatWeekday } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import { getOrderTotals } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { ArrivalBar } from "./ArrivalBar";

// One sentence about the goods, then good, broken and still to come (10.6).
export function ArrivalPanel(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;
  const totals = getOrderTotals(order);
  const arrived = totals.good + totals.damaged > 0;
  const name = order.items[0]?.product.name ?? "";
  const tone = toneOf(name);
  const shelves = [
    ...new Set(
      order.receipts.flatMap((receipt) =>
        receipt.items.flatMap((item) => (item.putawayShelf ? [item.putawayShelf.code] : [])),
      ),
    ),
  ];
  const isClosed = order.status === "CLOSED" || order.status === "CANCELLED";

  const boxes = [
    {
      dot: "bg-success",
      title: arrived ? `${formatCount(totals.good)} good` : "Good",
      text: !arrived
        ? "Not here yet"
        : shelves.length > 0
          ? `On ${shelves.join(", ")}`
          : // A later put away is not in this answer, so nothing is said about the shelf.
            `Received in ${order.warehouse.name}`,
    },
    {
      dot: "bg-error-strong",
      title: arrived ? `${formatCount(totals.damaged)} broken` : "Broken",
      text: !arrived ? "Not here yet" : totals.damaged > 0 ? "In quarantine" : "Nothing broken",
    },
    {
      dot: "bg-border-strong",
      title: `${formatCount(totals.outstanding)} still to come`,
      text: isClosed
        ? "Will not come"
        : totals.outstanding > 0
          ? `If ${order.supplier.name} sends them`
          : "Nothing is missing",
    },
  ];

  return (
    <Panel className="flex flex-col gap-6 p-5 sm:p-8">
      <div className="flex items-start gap-4 sm:gap-6">
        <span className={cn("flex size-16 shrink-0 rounded-md sm:size-24", tone.ground)}>
          <PackArt kind={packKindOf(name)} className={cn("m-auto size-10 sm:size-14", tone.art)} />
        </span>
        <div className="min-w-0">
          <h2 className="text-display-md text-balance">{headline(order, totals)}</h2>
          <p className="pt-1 text-body-md text-muted">{sentence(order, totals)}</p>
        </div>
      </div>
      <ArrivalBar {...totals} />
      <ul className="grid gap-4 sm:grid-cols-3">
        {boxes.map((box) => (
          <li key={box.dot} className="flex items-start gap-3">
            <span className={cn("mt-1 size-3 shrink-0 rounded-xs", box.dot)} aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-title-sm font-semibold">{box.title}</span>
              <span className="block text-body-sm text-muted">{box.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

type TTotals = ReturnType<typeof getOrderTotals>;

function headline(order: TPurchaseOrderDetail, totals: TTotals) {
  if (order.status === "DECLINED") return `${order.supplier.name} said no`;
  if (order.status === "CANCELLED") return "This order was cancelled";
  if (totals.good + totals.damaged === 0) return "Nothing is here yet";
  return `${formatCount(totals.good)} of ${formatCount(totals.ordered)} pieces are here`;
}

function sentence(order: TPurchaseOrderDetail, totals: TTotals) {
  const supplier = order.supplier.name;
  switch (order.status) {
    case "APPROVED":
      return `${supplier} has not answered yet.`;
    case "ACCEPTED":
      return order.promisedDeliveryDate
        ? `${supplier} promised ${formatWeekday(order.promisedDeliveryDate)}.`
        : `${supplier} accepted the order.`;
    case "DECLINED":
      return order.declineReason ?? "No reason was given.";
    case "CANCELLED":
      return "No goods are expected.";
    case "RECEIVED":
      return "Everything has arrived.";
    case "CLOSED":
      return totals.outstanding > 0
        ? `${formatCount(totals.outstanding)} never arrived. The order is closed.`
        : "The order is closed.";
    default:
      return totals.damaged > 0
        ? `${formatCount(totals.damaged)} were broken. ${supplier} can send ${formatCount(totals.outstanding)} more, or you stop waiting.`
        : `${formatCount(totals.outstanding)} are still to come. ${supplier} can send them, or you stop waiting.`;
  }
}
