import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { todayInDhaka } from "@/lib/formatDate";
import { formatMoney, subtractMoney } from "@/lib/money";
import type { TShopBill } from "../invoices.types";
import { billOpen, isPositive, payByLine } from "../money";

type TGlassesProps = {
  // Open orders, in the order the money fills them.
  bills: TShopBill[];
  // What each one gets from this payment, by order id.
  parts: Record<string, string>;
  hasAmount: boolean;
  chosenId: string | undefined;
  onChoose: (orderId: string) => void;
};

// One glass for each open order: as tall as what is open, filled by this payment.
export function Glasses(props: TGlassesProps) {
  const { bills, parts, hasAmount, chosenId, onChoose } = props;
  const today = todayInDhaka();
  const largest = Math.max(...bills.map((bill) => Number(billOpen(bill))));

  return (
    <ul className="flex flex-wrap items-end justify-center gap-3 p-1">
      {bills.map((bill, index) => {
        const open = billOpen(bill);
        const part = parts[bill.id] ?? "0.00";
        const share = Number(part) / Number(open);
        const left = subtractMoney(open, part);
        const due = payByLine(bill, today);
        const isStart = chosenId ? bill.id === chosenId : index === 0;
        const status = !hasAmount
          ? `${formatMoney(open)} open`
          : !isPositive(part)
            ? "Not reached"
            : isPositive(left)
              ? `${formatMoney(left)} left`
              : "Paid in full";

        return (
          <li key={bill.id} className="shrink-0">
            <button
              type="button"
              aria-pressed={isStart}
              aria-label={`${bill.soNumber}, ${formatMoney(open)} open, ${status}`}
              onClick={() => onChoose(bill.id)}
              className="group flex w-28 cursor-pointer flex-col items-center gap-2 rounded-md text-center"
            >
              <span className="flex h-44 w-full items-end">
                <span
                  className={cn(
                    "relative flex w-full overflow-hidden rounded-md shadow-card",
                    isStart
                      ? "bg-surface-soft ring-1 ring-primary/30"
                      : "bg-surface-soft group-hover:bg-primary-soft",
                  )}
                  // The smallest glass still holds its words.
                  style={{ height: `${40 + (Number(open) / largest) * 60}%` }}
                >
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 transition-all motion-reduce:transition-none",
                      share >= 1 ? "bg-success-soft" : "bg-primary-soft",
                    )}
                    style={{ height: `${share * 100}%` }}
                  />
                  <span className="relative m-auto flex flex-col px-1 text-caption-sm tabular-nums">
                    <ShowIf condition={hasAmount && isPositive(part)}>
                      <span className="font-semibold">{formatMoney(part)}</span>
                    </ShowIf>
                    <span className="text-muted">{status}</span>
                  </span>
                </span>
              </span>
              <span className="flex flex-col">
                <span className="text-title-sm">{bill.soNumber}</span>
                <span
                  className={cn("text-caption-sm", due.isLate ? "text-error-strong" : "text-muted")}
                >
                  {due.text}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
