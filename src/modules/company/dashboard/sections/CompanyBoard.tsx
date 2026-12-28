import { Plus, Store, Truck } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { ShopArt } from "@/components/art/ShopArt";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { env } from "@/configs/env_config";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { formatWeekday, greetingInDhaka, todayInDhaka } from "@/lib/formatDate";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TDashboardBoard, TManagementDashboard } from "../dashboard.types";
import { ManagerPanels } from "./ManagerPanels";
import { MoneyStreet } from "./MoneyStreet";
import { NeedStrip } from "./NeedStrip";
import { OrderColumns } from "./OrderColumns";
import { ShopOrders } from "./ShopOrders";
import { StockByProduct } from "./StockByProduct";
import { WaitingList } from "./WaitingList";

type TCompanyBoardProps = {
  figures: TManagementDashboard;
  board: TDashboardBoard;
  firstName: string;
  base: string;
  // Another warehouse was picked and its figures are on their way.
  isUpdating: boolean;
  isManager?: boolean;
};

// Every panel is laid out by the width of the board, not of the window: the menu beside it takes a
// different width on each screen.
export function CompanyBoard(props: TCompanyBoardProps) {
  const { figures, board, firstName, base, isUpdating, isManager = false } = props;

  return (
    <div className="@container">
      <div
        aria-busy={isUpdating || undefined}
        className={cn("flex flex-col gap-6 transition-opacity", isUpdating && "opacity-60")}
      >
        {/* On wider screens the top bar holds the greeting and the button. */}
        <Panel className="flex flex-col gap-4 p-4 lg:hidden">
          <div>
            <h1 className="text-board">
              {greetingInDhaka()}, {firstName}
            </h1>
            <p className="text-body-sm text-muted">{formatWeekday(todayInDhaka())}</p>
          </div>
          <BaseButton asChild>
            <Link href={`${base}/purchase-orders/new`}>
              <Plus aria-hidden="true" />
              New purchase order
            </Link>
          </BaseButton>
        </Panel>

        {isManager && env.apiMocks ? (
          <Panel className="p-4 text-body-sm text-muted">
            Dashboard figures come from the manager demo. Shared board details are sample
            company-wide records and may not match the selected warehouse.
          </Panel>
        ) : null}
        <Panel className="overflow-hidden">
          <MoneyStreet figures={figures} board={board} base={base} />
          <NeedStrip figures={figures} board={board} base={base} />
        </Panel>

        {isManager ? <ManagerPanels figures={figures} board={board} base={base} /> : null}

        <div className="grid gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
          <StockByProduct
            rows={board.stockByProduct}
            total={figures.stockValue}
            base={base}
            className="@2xl:col-span-2 @5xl:col-span-1"
          />
          <OrderColumns
            title="Ordered from suppliers"
            days={board.days}
            total={board.ordersBySupplier.total}
            fine="Approved"
            columns={board.ordersBySupplier.items.map((row) => ({
              id: row.supplier.id,
              name: row.supplier.name,
              total: row.total,
              waiting: row.waiting,
              href: `${base}/suppliers/${row.supplier.id}`,
              picture: row.products.map((product) => (
                <PackArt
                  key={product.name}
                  kind={packKindOf(product.name, product.category ?? "")}
                  className={cn("size-7", toneOf(product.name).art)}
                />
              )),
            }))}
            empty={{
              icon: Truck,
              title: "Nothing ordered yet",
              description: "Purchase orders of the last 30 days show here.",
            }}
          />
          <OrderColumns
            title="Ordered by shops"
            days={board.days}
            total={board.ordersByShop.total}
            fine="Confirmed"
            columns={board.ordersByShop.items.map((row) => ({
              id: row.shop.id,
              // The shop drawing already says it is a shop.
              name: row.shop.name.replace(/ (Shop|Store)$/, ""),
              total: row.total,
              waiting: row.waiting,
              href: `${base}/customers/${row.shop.id}`,
              picture: <ShopArt awning={toneOf(row.shop.name).art} className="w-10" />,
            }))}
            empty={{
              icon: Store,
              title: "No shop orders yet",
              description: "Shop orders of the last 30 days show here.",
            }}
          />
        </div>

        {/* On a phone the jobs come before the list of orders. */}
        <div className="grid gap-6 @5xl:grid-cols-3">
          <ShopOrders
            orders={board.openShopOrders}
            base={base}
            className={cn("@max-5xl:order-last", isManager ? "@5xl:col-span-3" : "@5xl:col-span-2")}
          />
          {!isManager ? <WaitingList waiting={board.waiting} base={base} /> : null}
        </div>
      </div>
    </div>
  );
}
