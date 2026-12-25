import { formatDate, formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import type { TReceipt } from "@/modules/company/purchase-orders/purchase-orders.types";
import type { TArrival } from "../../receiving.types";
import { ProductMark } from "../ProductMark";

type TReceiptPaperProps = { receipt: TReceipt; arrival: TArrival; companyName: string };

// The goods receipt as a sheet of paper. The signature lines show only on the printed copy.
export function ReceiptPaper(props: TReceiptPaperProps) {
  const { receipt, arrival, companyName } = props;
  const [first] = receipt.items;
  // With one row the batch stands in the facts above the table, as on the paper form.
  const oneBatch = receipt.items.length === 1 ? (first?.batch ?? null) : null;
  const facts = [
    { label: "From", value: arrival.supplier.name },
    { label: "Order", value: receipt.purchaseOrder.poNumber },
    { label: "Received", value: formatMoment(receipt.receivedAt) },
    { label: "Counted by", value: receipt.receivedBy.name },
    ...(oneBatch
      ? [
          { label: "Batch", value: oneBatch.batchNumber },
          {
            label: "Expiry",
            value: oneBatch.expiryDate ? formatDate(oneBatch.expiryDate.slice(0, 10)) : "None",
          },
        ]
      : []),
  ];

  return (
    <div className="flex min-w-0 flex-col gap-5 rounded-sm border border-hairline bg-canvas p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-ink pb-4">
        <div>
          <p className="text-display-lg">Goods receipt</p>
          <p className="text-body-sm text-muted">
            {companyName}, {receipt.warehouse.name}
          </p>
        </div>
        <p className="text-display-lg">{receipt.grnNumber}</p>
      </div>

      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label} className="min-w-0">
            <dt className="text-caption-sm text-muted">{fact.label}</dt>
            <dd className="text-caption font-semibold break-words">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <table className="w-full text-caption">
        <thead>
          <tr className="border-b border-hairline-soft text-right text-caption-sm text-muted">
            <th className="py-2 text-left font-medium">Product</th>
            <th className="px-1 py-2 font-medium">
              {arrival.status === "ACCEPTED" ? "Ordered" : "Expected"}
            </th>
            <th className="px-1 py-2 font-medium">Arrived</th>
            <th className="px-1 py-2 font-medium">Good</th>
            <th className="py-2 pl-1 font-medium">Damaged</th>
          </tr>
        </thead>
        <tbody>
          {receipt.items.map((item, index) => {
            const line = arrival.lines.find(
              (row) => row.purchaseOrderItemId === item.purchaseOrderItemId,
            );
            const isFirstOfLine =
              receipt.items.findIndex(
                (row) => row.purchaseOrderItemId === item.purchaseOrderItemId,
              ) === index;
            return (
              <tr key={item.id} className="border-b border-hairline-soft text-right">
                <td className="py-3 text-left">
                  <span className="flex items-center gap-2">
                    <ProductMark name={item.product.name} className="size-10 max-sm:hidden" />
                    <span className="flex min-w-0 flex-col">
                      <span className="break-words">{item.product.name}</span>
                      {!oneBatch && item.batch ? (
                        <span className="text-caption-sm text-muted">
                          Batch {item.batch.batchNumber}
                          {item.batch.expiryDate
                            ? `, until ${formatDate(item.batch.expiryDate.slice(0, 10))}`
                            : ""}
                        </span>
                      ) : null}
                    </span>
                  </span>
                </td>
                <td className="px-1 py-3 tabular-nums">
                  {isFirstOfLine && line ? formatCount(line.quantityOutstanding) : ""}
                </td>
                <td className="px-1 py-3 tabular-nums">{formatCount(item.quantityArrived)}</td>
                <td className="px-1 py-3 font-bold tabular-nums">
                  {formatCount(item.quantityGood)}
                </td>
                <td className="py-3 pl-1 font-bold text-error-strong tabular-nums">
                  {formatCount(item.quantityDamaged)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {receipt.damageNote ? (
        <p className="text-caption break-words">
          <strong>Note:</strong> {receipt.damageNote}
        </p>
      ) : null}

      <div className="hidden grid-cols-2 gap-8 pt-12 text-caption-sm print:grid">
        <p className="border-t border-ink pt-2">
          {receipt.receivedBy.name}, {companyName}
        </p>
        <p className="border-t border-ink pt-2">Driver, {arrival.supplier.name}</p>
      </div>
    </div>
  );
}
