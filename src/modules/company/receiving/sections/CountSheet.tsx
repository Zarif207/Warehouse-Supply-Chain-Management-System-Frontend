import type { TArrival } from "../receiving.types";

type TCountSheetProps = { arrival: TArrival; companyName: string };

const columns = ["Product", "Barcode", "Cartons", "Pieces", "Damaged", "Batch", "Expiry"];

// The paper to count with beside the truck. It leaves every number blank, so each piece is counted.
export function CountSheet(props: TCountSheetProps) {
  const { arrival, companyName } = props;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-display-lg">Count sheet</h1>
        <p className="text-body-sm">
          {companyName}, {arrival.warehouse.name}
        </p>
        <p className="text-body-sm">
          {arrival.purchaseOrder.poNumber} from {arrival.supplier.name}
        </p>
      </div>
      <table className="w-full border-collapse text-caption-sm">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} className="border border-ink p-2 text-left">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {arrival.lines.map((line) => (
            <tr key={line.purchaseOrderItemId}>
              <td className="border border-ink p-2">{line.product.name}</td>
              <td className="border border-ink p-2">{line.product.barcode ?? line.product.sku}</td>
              {columns.slice(2).map((column) => (
                <td key={column} className="border border-ink p-2">
                  <span className="block h-8" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="pt-8 text-body-sm">Counted by ______________________ Date ______________</p>
    </div>
  );
}
