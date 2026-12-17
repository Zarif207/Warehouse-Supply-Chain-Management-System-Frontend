import { StatCard } from "@/components/StatCard";
import { formatCount } from "@/lib/formatNumber";

type TProductsSummaryProps = {
  onHand: number;
  reserved: number;
  quarantine: number;
};

export function ProductsSummary(props: TProductsSummaryProps) {
  const { onHand, reserved, quarantine } = props;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <li>
        <StatCard label="On hand" value={formatCount(onHand)} hint="In the building" />
      </li>
      <li>
        <StatCard label="Reserved" value={formatCount(reserved)} hint="Promised to customers" />
      </li>
      <li>
        <StatCard
          label="Available"
          value={formatCount(onHand - reserved)}
          hint="Can still be sold"
        />
      </li>
      <li>
        <StatCard
          label="Quarantine"
          value={formatCount(quarantine)}
          hint="Damaged or returned, not sellable"
        />
      </li>
    </ul>
  );
}
