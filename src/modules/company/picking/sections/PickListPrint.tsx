import { buildStops, type TPickChoice } from "../picking-progress";
import type { TPickLine } from "../picking.types";

// While printing, only the paper marked `data-print="sheet"` is visible.
const printCss = `@media print {
  body * { visibility: hidden; }
  [data-print="sheet"], [data-print="sheet"] * { visibility: visible; }
  [data-print="sheet"] { position: absolute; top: 0; left: 0; right: 0; }
}`;

type TPickListPrintProps = { choice: TPickChoice; lines: TPickLine[] };

export function PickListPrint(props: TPickListPrintProps) {
  const { choice, lines } = props;
  const stops = buildStops(lines.filter((line) => line.salesOrder.id === choice.task.id));

  return (
    <div data-print="sheet" className="hidden print:block">
      <style>{printCss}</style>
      <h2 className="text-title-md font-semibold">
        {choice.task.shop.name}, {choice.task.soNumber}
      </h2>
      <table className="mt-4 w-full text-left text-body-sm">
        <thead>
          <tr className="border-b border-hairline">
            <th className="py-2">Shelf</th>
            <th>Product</th>
            <th>Batch</th>
            <th className="text-right">Pieces</th>
            <th className="text-right">Taken</th>
          </tr>
        </thead>
        <tbody>
          {stops.map((stop) => (
            <tr key={stop.key} className="border-b border-hairline">
              <td className="py-2">{stop.shelf.code}</td>
              <td>{stop.product.name}</td>
              <td>{stop.batchNumber}</td>
              <td className="text-right tabular-nums">{stop.quantity}</td>
              <td className="text-right">______</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
