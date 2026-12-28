import { PackArt } from "@/components/art/PackArt";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import { getStockLevel } from "../product-stock";
import type { TProduct } from "../products.types";

const grid = "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

export function ProductCards(props: { products: TProduct[]; base: string }) {
  const { products, base } = props;
  return (
    <ul className={grid}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} href={`${base}/products/${product.id}`} />
        </li>
      ))}
    </ul>
  );
}

function ProductCard(props: { product: TProduct; href: string }) {
  const { product } = props;
  const tone = toneOf(product.name);

  return (
    <Panel className="relative flex h-full flex-col overflow-hidden">
      <div className={cn("flex aspect-4/3 items-center justify-center", tone.ground, tone.art)}>
        <PackArt
          kind={packKindOf(product.name, product.category?.name)}
          className="size-24 sm:size-32"
        />
      </div>
      <div className="absolute top-2.5 left-2.5">
        <StockPill product={product} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <div className="flex flex-col">
          <Link
            href={props.href}
            className="text-title-sm font-semibold break-words after:absolute after:inset-0 after:rounded-md"
          >
            {product.name}
          </Link>
          <span className="text-caption-sm text-muted">
            {product.sku}, {product.cartonSize} in a carton
          </span>
        </div>
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-2">
          <span className="text-title-sm font-semibold tabular-nums">
            {formatMoney(product.sellingPrice)}
          </span>
          <span className="text-body-sm text-muted tabular-nums">
            {formatCount(product.stock.available)} free
          </span>
        </div>
      </div>
    </Panel>
  );
}

function StockPill(props: { product: TProduct }) {
  const { product } = props;
  if (!product.isActive) return <StatusPill tone="neutral">Inactive</StatusPill>;
  const level = getStockLevel(product);
  if (level === "out") return <StatusPill tone="problem">Out</StatusPill>;
  if (level === "low") return <StatusPill tone="waiting">Low</StatusPill>;
  return null;
}

export function ProductCardsSkeleton(props: { count?: number }) {
  const { count = 10 } = props;
  return (
    <ul className={grid} aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <Panel className="flex flex-col overflow-hidden">
            <Skeleton className="aspect-4/3 w-full rounded-none" />
            <div className="flex flex-col gap-2 p-4">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-5 w-full" />
            </div>
          </Panel>
        </li>
      ))}
    </ul>
  );
}
