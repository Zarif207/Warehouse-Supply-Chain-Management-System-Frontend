import { StatCard } from "@/components/StatCard";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { getDisposedLoss, getPutBackPieces, isInQuarantine } from "../returns-summary";
import type { TReturn } from "../returns.types";

type TReturnsSummaryProps = {
  returns: TReturn[];
  returnRate: string;
};

export function ReturnsSummary(props: TReturnsSummaryProps) {
  const { returns, returnRate } = props;
  const waiting = returns.filter(isInQuarantine).length;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
          value={formatBdt(getDisposedLoss(returns))}
          hint="At the buying price"
        />
      </li>
      <li>
        <StatCard label="Return rate" value={returnRate} hint="Of delivered pieces" />
      </li>
    </ul>
  );
}
