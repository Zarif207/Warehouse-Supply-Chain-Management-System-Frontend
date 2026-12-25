import { PackArt } from "@/components/art/PackArt";
import { DataTable, CellDetail, type TColumn } from "@/components/data-table/DataTable";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TPurchaseOrderDetail, TPurchaseOrderItem } from "../purchase-orders.types";

// The lines of an order with its total.
export function OrderLines(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;

  return (
    <Panel className="overflow-hidden">
      <DataTable
        caption="Products on this order"
        rows={order.items}
        columns={columns}
        getKey={(line) => line.id}
      />
      <p className="flex items-baseline justify-end gap-6 border-t border-hairline-soft px-6 py-4">
        <span className="text-body-sm text-muted">Total</span>
        <span className="text-display-xl tabular-nums">{formatMoney(order.totalAmount)}</span>
      </p>
    </Panel>
  );
}

export function ProductMark(props: { name: string; detail: string }) {
  const { name, detail } = props;
  const tone = toneOf(name);
  return (
    <span className="flex items-center gap-3">
      <span className={cn("flex size-11 shrink-0 rounded-sm", tone.ground)}>
        <PackArt kind={packKindOf(name)} className={cn("m-auto size-7", tone.art)} />
      </span>
      <span className="min-w-0">
        <span className="block break-words">{name}</span>
        <CellDetail>{detail}</CellDetail>
      </span>
    </span>
  );
}

const columns: TColumn<TPurchaseOrderItem>[] = [
  {
    key: "product",
    header: "Product",
    phone: "title",
    cell: (line) => <ProductMark name={line.product.name} detail={line.product.sku} />,
  },
  {
    key: "pieces",
    header: "Pieces",
    align: "right",
    cell: (line) => formatCount(line.quantityOrdered),
  },
  {
    key: "price",
    header: "Buying price",
    align: "right",
    cell: (line) => formatMoney(line.unitBuyingPrice),
  },
  {
    key: "total",
    header: "Total",
    align: "right",
    phone: "amount",
    cell: (line) => <span className="font-semibold">{formatMoney(line.lineTotal)}</span>,
  },
];
