import { StatCard } from "@/components/StatCard";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { getDisposedValue, getPutBackPieces, isInQuarantine } from "../returns-summary";
import type { TReturn } from "../returns.types";

type TReturnsSummaryProps = {
  returns: TReturn[];
};

// The cards add up the returns that are loaded. A return rate needs a report endpoint, so it is
// not shown here.
export function ReturnsSummary(props: TReturnsSummaryProps) {
  const { returns } = props;
  const waiting = returns.filter(isInQuarantine).length;

  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      <li>
        <StatCard
          label="In quarantine"
          value={formatCount(waiting)}
          hint="Waiting for a decision"
          isProblem={waiting > 0}
        />
      </li>
      <li>
        <StatCard
          label="Put back"
          value={`${formatCount(getPutBackPieces(returns))} pieces`}
          hint="Available again"
        />
      </li>
      <li>
        <StatCard
          label="Disposed (loss)"
          value={formatMoney(getDisposedValue(returns))}
          hint="At the selling price"
        />
      </li>
    </ul>
  );
}
