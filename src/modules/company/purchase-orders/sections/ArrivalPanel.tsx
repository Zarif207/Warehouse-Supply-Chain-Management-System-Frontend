import { TruckMark } from "@/components/art/TruckMark";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatWeekday } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { getOrderTotals } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { ArrivalBar } from "./ArrivalBar";
import { OrderCrate } from "./OrderCrate";

// One sentence about the goods, then good, broken and still to come (10.6).
export function ArrivalPanel(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;
  const totals = getOrderTotals(order);
  const arrived = totals.good + totals.damaged > 0;
  const shelves = [
    ...new Set(
      order.receipts.flatMap((receipt) =>
        receipt.items.flatMap((item) => (item.putawayShelf ? [item.putawayShelf.code] : [])),
      ),
    ),
  ];
  const isClosed = order.status === "CLOSED" || order.status === "CANCELLED";
  // Accepted with nothing here yet: the banner alone says what is coming (10.5, po-answer-7).
  const isOnTheWay = order.status === "ACCEPTED" && !arrived;
  const supplierLine =
    isOnTheWay && order.promisedDeliveryDate
      ? `${order.supplier.name} promised ${formatWeekday(order.promisedDeliveryDate)}`
      : arrived
        ? `Arrived from ${order.supplier.name}`
        : order.supplier.name;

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
    <Panel className="overflow-hidden">
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-3 p-6">
          <div>
            <p className="font-semibold">{supplierLine}</p>
            <p className="flex flex-wrap items-baseline gap-2">
              <span className="text-4xl font-semibold sm:text-5xl">
                {formatCount(isOnTheWay ? totals.ordered : totals.good)}
              </span>
              <span>
                {isOnTheWay
                  ? "pieces on the way"
                  : `of ${formatCount(totals.ordered)} pieces are here`}
              </span>
            </p>
          </div>
          <div className="flex items-end gap-4 max-sm:hidden">
            <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-32" />
            <ShowIf condition={order.status !== "DECLINED" && order.status !== "CANCELLED"}>
              <OrderCrate
                names={order.items.map((line) => line.product.name)}
                pieces={arrived ? totals.good : totals.ordered}
                hasBroken={totals.damaged > 0}
              />
            </ShowIf>
          </div>
        </div>
        <div className="road h-4" />
      </div>
      <ShowIf condition={!isOnTheWay}>
        <div className="flex flex-col gap-3 p-5 sm:px-6">
          <p className="font-semibold">
            {order.status === "DECLINED" || order.status === "CANCELLED"
              ? `${headline(order, totals)}. `
              : ""}
            {sentence(order, totals)}
          </p>
          <ArrivalBar {...totals} />
          <ul className="grid gap-4 sm:grid-cols-3">
            {boxes.map((box) => (
              <li key={box.dot} className="flex items-start gap-3">
                <span
                  className={cn("mt-1 size-3 shrink-0 rounded-xs", box.dot)}
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-title-sm font-semibold">{box.title}</span>
                  <span className="block text-body-sm text-muted">{box.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </ShowIf>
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
