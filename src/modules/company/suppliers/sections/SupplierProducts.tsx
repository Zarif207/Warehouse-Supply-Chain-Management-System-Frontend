import { PackArt } from "@/components/art/PackArt";
import { Panel } from "@/components/Panel";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TSupplierDetail } from "../suppliers.types";

export function SupplierProducts(props: { products: TSupplierDetail["products"] }) {
  const { products } = props;

  return (
    <Panel className="flex flex-col gap-4 p-5 sm:p-8">
      <h2 className="text-title-md font-semibold">They sell us</h2>
      <NoResultFoundWrapper
        data={products}
        fallback={
          <p className="text-body-md text-muted">
            No product names them yet. Choose them as main supplier when you add a product.
          </p>
        }
      >
        <ul className="flex flex-col divide-y divide-hairline-soft">
          {products.map((product) => {
            const tone = toneOf(product.name);
            return (
              <li key={product.id} className="flex items-center gap-3 py-3">
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-sm",
                    tone.ground,
                    tone.art,
                  )}
                >
                  <PackArt kind={packKindOf(product.name)} className="size-8" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-semibold">{product.name}</span>
                  <span className="truncate text-body-sm text-muted">{product.sku}</span>
                </span>
                <span className="shrink-0 tabular-nums">{formatMoney(product.buyingPrice)}</span>
              </li>
            );
          })}
        </ul>
      </NoResultFoundWrapper>
    </Panel>
  );
}
