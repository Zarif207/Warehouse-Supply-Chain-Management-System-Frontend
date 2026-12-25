import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Button } from "@/components/ui/button";
import { formatWeekday } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { callHref } from "@/modules/company/suppliers/supplier-labels";
import { getOrderDue, getOrderOwed, getOrderTotals } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";

type TNextStepProps = {
  order: TPurchaseOrderDetail;
  base: string;
  // Who to ask for on the phone.
  person: string;
  phone: string | null;
  onAnswer: () => void;
  onCancel: () => void;
  onClose: () => void;
};

type TChoice = { title: string; text: string; action: ReactNode };

// "What now?": the one or two things that can happen to this order (10.6).
export function NextStep(props: TNextStepProps) {
  const choices = choicesFor(props);

  return (
    <Panel className="flex flex-col gap-4 p-5 sm:p-6 print:hidden">
      <h2 className="text-title-md">What now?</h2>
      {choices.map((choice) => (
        <div
          key={choice.title}
          className="flex flex-col gap-3 rounded-md border border-hairline p-5"
        >
          <div>
            <h3 className="text-title-sm font-semibold">{choice.title}</h3>
            <p className="pt-1 text-body-sm text-muted">{choice.text}</p>
          </div>
          {choice.action}
        </div>
      ))}
    </Panel>
  );
}

function choicesFor(props: TNextStepProps): TChoice[] {
  const { order, base, person, phone, onAnswer, onCancel, onClose } = props;
  const supplier = order.supplier.name;
  const totals = getOrderTotals(order);
  const call = phone ? (
    <Button asChild variant="secondary">
      <a href={callHref(phone)}>
        <Phone aria-hidden="true" />
        Call {person}
      </a>
    </Button>
  ) : null;
  const cancel: TChoice = {
    title: "Stop the order",
    text: "Nothing has arrived yet.",
    action: (
      <BaseButton variant="secondary" onClick={onCancel}>
        Cancel order
      </BaseButton>
    ),
  };
  const open = (href: string, label: string) => (
    <Button asChild variant="secondary">
      <Link href={href}>{label}</Link>
    </Button>
  );

  switch (order.status) {
    case "APPROVED":
      return [
        {
          title: `Ask ${supplier}`,
          text: "Call them and write their answer down, or wait for their answer in the portal.",
          action: <BaseButton onClick={onAnswer}>Record the supplier&apos;s answer</BaseButton>,
        },
        cancel,
      ];
    case "ACCEPTED":
      return [
        {
          title: "Wait for the goods",
          text: order.promisedDeliveryDate
            ? `${supplier} promised ${formatWeekday(order.promisedDeliveryDate)}.`
            : "Staff receive them when they arrive.",
          action: call,
        },
        cancel,
      ];
    case "PARTLY_RECEIVED":
      return [
        {
          title: `Wait for ${formatCount(totals.outstanding)} more`,
          text: "The order stays open. New goods are received on this same order.",
          action: call,
        },
        {
          title: "Stop waiting",
          text: `The order closes. You pay ${formatMoney(getOrderOwed(order))} for ${formatCount(totals.good)} pieces.`,
          action: <BaseButton onClick={onClose}>Close the order</BaseButton>,
        },
      ];
    case "DECLINED":
    case "CANCELLED":
      return [
        {
          title: "Order it again",
          text: "The same products go into a new order, for this supplier or another.",
          action: open(`${base}/purchase-orders/new?copyFrom=${order.id}`, "Copy into a new order"),
        },
      ];
    default:
      return [
        {
          title: order.status === "CLOSED" ? "The order is closed" : "All goods are here",
          text: `You owe ${formatMoney(getOrderDue(order))} for this order.`,
          action: open(`${base}/suppliers/${order.supplier.id}`, `Open ${supplier}`),
        },
      ];
  }
}
