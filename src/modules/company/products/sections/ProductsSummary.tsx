import { StatCard } from "@/components/StatCard";
import { formatCount } from "@/lib/formatNumber";
import type { TProduct } from "../products.types";

type TProductsSummaryProps = {
  // The products loaded so far. The backend has no totals for the whole list yet.
  products: TProduct[];
};

export function ProductsSummary(props: TProductsSummaryProps) {
  const { products } = props;
  const onHand = products.reduce((sum, product) => sum + product.stock.onHand, 0);
  const reserved = products.reduce((sum, product) => sum + product.stock.reserved, 0);
  const available = products.reduce((sum, product) => sum + product.stock.available, 0);
  const quarantined = products.reduce((sum, product) => sum + product.stock.quarantined, 0);

  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <li>
        <StatCard label="On hand" value={formatCount(onHand)} hint="In the building" />
      </li>
      <li>
        <StatCard label="Reserved" value={formatCount(reserved)} hint="Promised to customers" />
      </li>
      <li>
        <StatCard label="Available" value={formatCount(available)} hint="Can still be sold" />
      </li>
      <li>
        <StatCard
          label="Quarantine"
          value={formatCount(quarantined)}
          hint="Damaged or returned, not sellable"
        />
      </li>
    </ul>
  );
}
