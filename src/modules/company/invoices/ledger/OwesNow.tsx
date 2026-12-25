import { Phone } from "lucide-react";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatDayMonth } from "@/lib/formatDate";
import { addMoney, compareMoney, formatMoney } from "@/lib/money";
import type { TShopAccount, TShopContact } from "../invoices.types";
import { billOpen, isPositive } from "../money";

type TOwesNowProps = {
  account: TShopAccount;
  // Missing while it loads or when it cannot be read; then there is nobody to call.
  contact: TShopContact | undefined;
  className?: string;
};

const DAYS_SHOWN = 3;

export function OwesNow(props: TOwesNowProps) {
  const { account, contact, className } = props;
  const limit = account.shop.creditLimit;
  const hasLimit = isPositive(limit);
  const isOverLimit = hasLimit && compareMoney(account.due, limit) === 1;
  const share = hasLimit ? Math.min(1, Math.max(0, Number(account.due) / Number(limit))) : 0;

  // What has to be paid on each day, the earliest day first.
  const byDay = new Map<string, string>();
  for (const bill of account.bills) {
    if (!bill.dueDate || !isPositive(billOpen(bill))) continue;
    byDay.set(bill.dueDate, addMoney(byDay.get(bill.dueDate) ?? "0.00", billOpen(bill)));
  }
  const days = [...byDay].sort(([a], [b]) => a.localeCompare(b)).slice(0, DAYS_SHOWN);
  const bought = addMoney("0.00", ...account.bills.map((bill) => bill.totalAmount));
  const paid = addMoney("0.00", ...account.payments.map((payment) => payment.amount));

  return (
    <Panel className={cn("flex flex-col gap-4 p-5 sm:p-6", className)}>
      <div>
        <p className="text-body-sm text-muted">Owes now</p>
        <p className="text-display-xl tabular-nums">{formatMoney(account.due)}</p>
      </div>
      <ShowIf condition={hasLimit}>
        <div className="flex flex-col gap-2">
          <span className="h-2 overflow-hidden rounded-full bg-surface-strong" aria-hidden="true">
            <span
              className={cn("block h-full rounded-full", isOverLimit ? "bg-error" : "bg-ink")}
              style={{ width: `${share * 100}%` }}
            />
          </span>
          <p className="flex justify-between gap-3 text-caption-sm text-muted">
            <span className={cn(isOverLimit && "text-error-strong")}>
              {isOverLimit ? "Over the limit" : "In use"}
            </span>
            <span className="tabular-nums">Limit {formatMoney(limit)}</span>
          </p>
        </div>
      </ShowIf>
      <dl className="divide-y divide-hairline border-t border-hairline text-body-sm">
        {days.map(([day, amount], index) => (
          <Line
            key={day}
            label={`${index === 0 ? "Next day to pay" : "Then"} ${formatDayMonth(day)}`}
            value={formatMoney(amount)}
          />
        ))}
        <Line label="Bought on StockFlow" value={formatMoney(bought)} />
        <Line label="Paid on StockFlow" value={formatMoney(paid)} />
        <ShowIf condition={isPositive(account.openingDue)}>
          <Line label="Owed from before" value={formatMoney(account.openingDue)} />
        </ShowIf>
        <ShowIf condition={isPositive(account.balance)}>
          <Line label="Paid in advance" value={formatMoney(account.balance)} />
        </ShowIf>
      </dl>
      {contact?.phone ? (
        <BaseButton asChild variant="secondary" data-print="skip">
          <a href={`tel:${contact.phone}`}>
            <Phone aria-hidden="true" />
            Call {contact.contactPerson ?? account.shop.name}
          </a>
        </BaseButton>
      ) : null}
    </Panel>
  );
}

function Line(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div className="flex justify-between gap-3 py-3">
      <dt className="text-muted">{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>
  );
}
