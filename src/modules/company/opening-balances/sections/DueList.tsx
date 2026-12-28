import { Wallet } from "lucide-react";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { formatMoney } from "@/lib/money";
import type { TOpeningDue } from "../opening-balances.types";
import { EntryState } from "./EntryState";

type TDueListProps = {
  dues: TOpeningDue[];
  partyLabel: "shop" | "supplier";
  onRemove: (id: string) => void;
};

export function DueList(props: TDueListProps) {
  const { dues, partyLabel, onRemove } = props;

  return (
    <NoResultFoundWrapper
      data={dues}
      icon={Wallet}
      title="No dues yet"
      description={
        partyLabel === "shop"
          ? "Add every shop that still has to pay you for old orders."
          : "Add every supplier you still have to pay for old orders."
      }
      className="min-h-48"
    >
      <ul className="divide-y divide-hairline-soft">
        {dues.map((due) => (
          <li key={due.id} className="flex flex-col gap-2 py-3">
            <div className="flex items-start justify-between gap-3">
              <span className="min-w-0 text-title-sm break-words">{due.partyName}</span>
              <span className="shrink-0 text-title-sm tabular-nums">{formatMoney(due.amount)}</span>
            </div>
            <EntryState state={due.state} name={due.partyName} onRemove={() => onRemove(due.id)} />
          </li>
        ))}
      </ul>
    </NoResultFoundWrapper>
  );
}
