import { Avatar } from "@/components/Avatar";
import { Panel } from "@/components/Panel";
import { formatDayMonth } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { getOrderDue } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";

// Who answered, who received, who approved, and what is paid.
export function OrderPeople(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;
  const receipt = order.receipts.at(-1);
  const people = [
    { key: "supplier", name: order.supplier.name, text: answerOf(order) },
    {
      key: "receiver",
      name: receipt?.receivedBy.name ?? "Nobody yet",
      text: receipt ? `Received it, ${receipt.grnNumber}` : "Nothing is received",
    },
    {
      key: "approver",
      name: order.approvedBy?.name ?? "Not approved",
      text: order.approvedAt ? `Approved it on ${formatDayMonth(order.approvedAt)}` : "No approval",
    },
  ];

  return (
    <Panel className="flex flex-col gap-5 p-5 sm:p-6">
      <ul className="grid gap-5 md:grid-cols-3">
        {people.map((person) => (
          <li key={person.key} className="flex items-center gap-3">
            <Avatar name={person.name} className="size-11" />
            <span className="min-w-0">
              <span className="block text-title-sm font-semibold break-words">{person.name}</span>
              <span className="block text-body-sm text-muted">{person.text}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap justify-between gap-3 border-t border-hairline-soft pt-4 text-body-sm">
        <span className="text-muted">Paid {formatMoney(order.paidAmount)}</span>
        <span className="font-semibold">You owe {formatMoney(getOrderDue(order))}</span>
      </p>
    </Panel>
  );
}

function answerOf(order: TPurchaseOrderDetail) {
  if (order.status === "DECLINED") return "Said no";
  if (!order.acceptedVia) return "Has not answered";
  const day = order.promisedDeliveryDate
    ? ` for ${formatDayMonth(order.promisedDeliveryDate)}`
    : "";
  if (order.acceptedVia === "PORTAL") return `Accepted in the portal${day}`;
  const writer = order.responseRecordedBy?.name;
  return `Accepted by phone${day}${writer ? `, written down by ${writer}` : ""}`;
}
