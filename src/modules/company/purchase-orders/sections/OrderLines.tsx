import { PackArt } from "@/components/art/PackArt";
import { DataTable, CellDetail, type TColumn } from "@/components/data-table/DataTable";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TPurchaseOrderDetail, TPurchaseOrderItem } from "../purchase-orders.types";

// The lines of an order with its total.
export function OrderLines(props: { order: TPurchaseOrderDetail; isCompact?: boolean }) {
  const { order, isCompact } = props;

  return (
    <Panel className="overflow-hidden">
      <h2 className="px-6 pt-5 pb-2 text-title-md">Products</h2>
      <DataTable
        caption="Products on this order"
        rows={order.items}
        columns={isCompact ? compactColumns : columns}
        getKey={(line) => line.id}
      />
      <p className="flex items-baseline justify-end gap-6 border-t border-hairline-soft px-6 py-4">
        <span className="text-body-sm text-muted">Total</span>
        <span className="text-display-xl tabular-nums">{formatMoney(order.totalAmount)}</span>
      </p>
    </Panel>
  );
}

export function ProductMark(props: { name: string; detail: string; label?: string }) {
  const { name, detail, label = name } = props;
  const tone = toneOf(name);
  return (
    <span className="flex items-center gap-3">
      <span className={cn("flex size-11 shrink-0 rounded-sm", tone.ground)}>
        <PackArt kind={packKindOf(name)} className={cn("m-auto size-7", tone.art)} />
      </span>
      <span className="min-w-0">
        <span className="block break-words">{label}</span>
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
    cell: (line) => {
      const tone = toneOf(line.product.name);
      const shown = Math.min(line.quantityOrdered, 56);
      return (
        <div className="flex flex-col gap-2">
          <ProductMark name={line.product.name} detail={line.product.sku} />
          <div className="flex flex-wrap items-center gap-1 pl-14" aria-hidden="true">
            {Array.from({ length: shown }, (_, index) => (
              <PackArt
                key={index}
                kind={packKindOf(line.product.name)}
                className={cn("size-4", tone.art)}
              />
            ))}
            {line.quantityOrdered > shown ? (
              <span className="text-caption-sm text-muted">
                +{formatCount(line.quantityOrdered - shown)}
              </span>
            ) : null}
          </div>
        </div>
      );
    },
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
    cell: (line) => <span className="whitespace-nowrap">{formatMoney(line.unitBuyingPrice)}</span>,
  },
  {
    key: "total",
    header: "Total",
    align: "right",
    phone: "amount",
    cell: (line) => (
      <span className="font-semibold whitespace-nowrap">{formatMoney(line.lineTotal)}</span>
    ),
  },
];

// After a delivery the pieces are drawn above, so each product is one short row (10.6).
const compactColumns: TColumn<TPurchaseOrderItem>[] = columns.map((column) =>
  column.key === "product"
    ? {
        ...column,
        cell: (line) => <ProductMark name={line.product.name} detail={line.product.sku} />,
      }
    : column,
);
