"use client";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Link } from "@/components/navigation/Link";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import type { TSalesOrderDetail } from "../sales-orders.types";
import { SalesOrderSummary } from "./SalesOrderSummary";

type TPendingOrderProps = {
  order: TSalesOrderDetail;
  base: string;
  canConfirm: boolean;
  isMine: boolean;
  onCancel?: () => void;
  onConfirm: () => void;
};
export function PendingOrder(props: TPendingOrderProps) {
  const { order, base, canConfirm, onCancel, onConfirm, isMine } = props;
  return (
    <SalesOrderSummary
      order={order}
      base={base}
      bannerLabel={`${isMine ? "You" : order.enteredBy.name} took an order from ${order.shop.name}`}
      bannerAmount={formatMoney(order.totalAmount)}
      historyLast={canConfirm ? "You decide" : "Waiting for a manager to decide"}
      bannerDetail={`for ${formatCount(order.pieces)} pieces`}
    >
      <Panel className="p-6">
        <h2 className="text-title-md">
          {canConfirm ? "Your decision" : "Waiting for a manager to say yes"}
        </h2>
        <p className="py-3 text-body-sm text-muted">
          Confirm it and {formatCount(order.pieces)} pieces are held for {order.shop.name}. Or
          cancel the order.
        </p>
        <ShowIf condition={order.items.some((item) => item.quantityShort > 0)}>
          <p className="text-body-sm text-warning">
            Some products are short. Review the stock before confirming.
          </p>
        </ShowIf>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <ShowIf condition={!!onCancel}>
            <BaseButton variant="secondary" onClick={onCancel}>
              Cancel order
            </BaseButton>
          </ShowIf>
          <ShowIf condition={canConfirm}>
            <BaseButton onClick={onConfirm}>Confirm {order.soNumber}</BaseButton>
          </ShowIf>
        </div>
        <ShowIf condition={!canConfirm && !onCancel}>
          <Link className="text-body-sm text-muted underline" href={`${base}/sales-orders`}>
            All sales orders
          </Link>
        </ShowIf>
      </Panel>
    </SalesOrderSummary>
  );
}
