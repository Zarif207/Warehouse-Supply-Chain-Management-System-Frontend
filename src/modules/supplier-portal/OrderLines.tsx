import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import type { TPortalOrder } from "./portal.types";
import { ProductArt } from "./ProductArt";

type TOrderLinesProps = {
  items: TPortalOrder["items"];
  // The buying price and the sum of each line, where the supplier decides or looks back.
  showPrices?: boolean;
};

// The products of an order, each with its pieces.
export function OrderLines(props: TOrderLinesProps) {
  const { items, showPrices = false } = props;
  return (
    <ul className="divide-y divide-hairline-soft">
      {items.map((line) => (
        <li key={line.id} className="flex items-center gap-4 py-3">
          <ProductArt name={line.product.name} />
          <span className="min-w-0 flex-1">
            <span className="block text-title-sm break-words">{line.product.name}</span>
            <ShowIf condition={showPrices}>
              <span className="block text-body-sm text-muted">
                {formatMoney(line.unitBuyingPrice)} a piece
              </span>
            </ShowIf>
          </span>
          <span className="shrink-0 text-right tabular-nums">
            <span className="block">
              <strong>{formatCount(line.quantityOrdered)}</strong>{" "}
              <span className="text-body-sm text-muted">pieces</span>
            </span>
            <ShowIf condition={showPrices}>
              <span className="block text-body-sm text-muted">{formatMoney(line.lineTotal)}</span>
            </ShowIf>
          </span>
        </li>
      ))}
    </ul>
  );
}
