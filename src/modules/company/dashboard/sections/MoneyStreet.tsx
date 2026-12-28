import type { ReactNode } from "react";
import { ShopArt, type TArtProduct } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { formatWholeMoney } from "@/lib/money";
import type { TDashboardBoard, TManagementDashboard } from "../dashboard.types";
import { StreetView } from "../art/StreetView";
import { WarehouseArt } from "../art/WarehouseArt";

type TMoneyStreetProps = {
  figures: TManagementDashboard;
  board: TDashboardBoard;
  base: string;
};

// The banner: every amount stands above the place it belongs to, along one road
// (design-reference/sections/06-company-dashboard-scene.md). The shelves and the shop window show
// goods this company really has.
export function MoneyStreet(props: TMoneyStreetProps) {
  const { figures, board, base } = props;
  const { warehouses, counts } = figures;
  const inStock = board.stockByProduct.filter((row) => row.onHand > 0).map((row) => row.product);
  const ordered = firstProducts(board.openShopOrders.items.flatMap((order) => order.products));
  const sign = warehouses.length === 1 ? warehouses[0].name : `${warehouses.length} warehouses`;

  return (
    <div className="grid grid-cols-2 bg-primary text-on-primary @3xl:grid-cols-4">
      <Stop
        part={0}
        label={figures.supplierDue === null ? `Stock in ${sign}` : "Stock you own"}
        value={<Amount value={figures.stockValue} />}
        href={`${base}/products`}
      >
        <WarehouseArt name={sign} goods={inStock} className="w-43 max-w-full" />
      </Stop>
      <Stop
        part={1}
        // Only the owner sees what the company owes; a manager follows the deliveries instead.
        label={figures.supplierDue === null ? "Late deliveries" : "You owe suppliers"}
        value={
          figures.supplierDue === null ? (
            counts.lateArrivals
          ) : (
            <Amount value={figures.supplierDue} />
          )
        }
        href={figures.supplierDue === null ? `${base}/receiving` : `${base}/suppliers?show=owed`}
      >
        <TruckMark
          first="fill-canvas"
          second="fill-ink"
          wheel="stroke-ink"
          className="-mb-1 w-44 max-w-full"
        />
      </Stop>
      <Stop
        part={2}
        label="Shops owe you"
        value={<Amount value={figures.shopDue} />}
        href={`${base}/customers?show=due`}
      >
        <ShopArt awning="text-ink" goods={ordered} className="w-37 max-w-full" />
      </Stop>
      <Stop
        part={3}
        label="Sold in 30 days"
        value={<Amount value={figures.salesLast30Days} />}
        href={`${base}/sales-orders?show=DELIVERED`}
      >
        <TruckMark
          first="fill-ink"
          second="fill-canvas"
          wheel="stroke-ink"
          className="-mb-1 w-44 max-w-full"
        />
      </Stop>
    </div>
  );
}

function firstProducts(products: TArtProduct[]) {
  return [...new Map(products.map((product) => [product.name, product])).values()].slice(0, 3);
}

function Amount(props: { value: string }) {
  const { value } = props;
  return (
    <>
      <span className="text-title-md font-bold tracking-normal @5xl:text-display-sm @5xl:font-bold">
        BDT
      </span>{" "}
      {formatWholeMoney(value)}
    </>
  );
}

type TStopProps = {
  part: 0 | 1 | 2 | 3;
  label: string;
  value: ReactNode;
  href: string;
  children: ReactNode;
};

// One quarter of the street. The four quarters join into one view, on one road or on two.
function Stop(props: TStopProps) {
  const { part, label, value, href, children } = props;
  return (
    <Link
      href={href}
      className="group flex h-52 min-w-0 flex-col focus-visible:-outline-offset-4 focus-visible:outline-canvas @3xl:h-73"
    >
      <span className="relative z-10 flex flex-col px-4 pt-4 @3xl:px-5 @3xl:pt-6">
        <span className="text-body-sm font-bold underline-offset-4 group-hover:underline @5xl:text-lg @5xl:font-bold">
          {label}
        </span>
        <span className="truncate text-figure tabular-nums">{value}</span>
      </span>
      <span className="relative flex min-h-0 flex-1 items-end px-4 @3xl:px-5">
        <StreetView part={part} />
        <span className="relative flex w-3/4 items-end @3xl:w-full">{children}</span>
      </span>
      <span className="road relative h-6 shrink-0 @3xl:h-7.5" />
    </Link>
  );
}
