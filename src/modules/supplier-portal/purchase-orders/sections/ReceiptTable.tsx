import { formatCount } from "@/lib/formatNumber";
import type { TPortalOrder } from "../../portal.types";
import { ProductArt } from "../../ProductArt";

// Each product: ordered, taken as good, and broken, over all deliveries.
export function ReceiptTable(props: { items: TPortalOrder["items"] }) {
  const { items } = props;
  return (
    <table className="w-full border-y-2 border-ink text-body-sm">
      <thead>
        <tr className="border-b border-hairline text-caption-sm text-muted *:py-3 *:font-normal">
          <th scope="col" className="text-left">
            Product
          </th>
          <th scope="col" className="pl-3 text-right">
            Ordered
          </th>
          <th scope="col" className="pl-3 text-right">
            Good
          </th>
          <th scope="col" className="pl-3 text-right">
            Broken
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map((line) => (
          <tr key={line.id} className="tabular-nums *:py-2">
            <th scope="row" className="text-left font-semibold">
              <span className="flex items-center gap-3">
                <ProductArt name={line.product.name} className="max-sm:hidden" />
                <span className="min-w-0 break-words">{line.product.name}</span>
              </span>
            </th>
            <td className="pl-3 text-right">{formatCount(line.quantityOrdered)}</td>
            <td className="pl-3 text-right font-semibold text-success">
              {formatCount(line.quantityGood)}
            </td>
            <td
              className={
                line.quantityDamaged > 0
                  ? "pl-3 text-right font-semibold text-error-strong"
                  : "pl-3 text-right"
              }
            >
              {formatCount(line.quantityDamaged)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
