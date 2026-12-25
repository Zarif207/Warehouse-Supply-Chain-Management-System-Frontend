import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, compareMoney, formatMoney, multiplyMoney, subtractMoney } from "@/lib/money";
import { damagedOf, goodValueOf, piecesOf } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";

type TReceiptSumsProps = {
  order: TPortalOrder;
  companyName: string;
};

// The order's amount, what comes off it, and what the company owes for the good pieces.
export function ReceiptSums(props: TReceiptSumsProps) {
  const { order, companyName } = props;
  const only = order.items.length === 1 ? order.items[0] : null;
  const owed = goodValueOf(order);
  const off = subtractMoney(order.totalAmount, owed);
  const damaged = damagedOf(order);
  const damagedValue = addMoney(
    "0.00",
    ...order.items.map((line) => multiplyMoney(line.unitBuyingPrice, line.quantityDamaged)),
  );
  // "Broken" only when the broken pieces are the whole difference; some may never have come.
  const isAllBroken = damaged > 0 && compareMoney(damagedValue, off) === 0;
  const each = only ? ` × ${formatMoney(only.unitBuyingPrice)}` : " pieces";

  return (
    <dl className="flex flex-col gap-3 text-body-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-muted">
          Ordered, {formatCount(piecesOf(order))}
          {each}
        </dt>
        <dd className="shrink-0 tabular-nums">{formatMoney(order.totalAmount)}</dd>
      </div>
      <ShowIf condition={compareMoney(off, "0") > 0}>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">
            {isAllBroken ? `Broken, ${formatCount(damaged)}${each}` : "Broken or not arrived"}
          </dt>
          <dd className="shrink-0 tabular-nums">− {formatMoney(off)}</dd>
        </div>
      </ShowIf>
      <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-hairline pt-4">
        <dt className="text-title-md font-semibold">{companyName} owes you</dt>
        <dd className="text-display-xl tabular-nums">{formatMoney(owed)}</dd>
      </div>
    </dl>
  );
}
