import { ArrowRight } from "lucide-react";
import { ProductTile } from "@/components/art/ProductTile";
import { DataTable, type TColumn } from "@/components/data-table/DataTable";
import { Link } from "@/components/navigation/Link";
import { formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { cn } from "@/lib/cn";
import { getReferencePath, joinMoves, movementLabels } from "../../inventory-calc";
import type { TMovement } from "../../inventory.types";

type TMovementRow = ReturnType<typeof joinMoves>[number];

function locationLabel(m: TMovement) {
  const shelf =
    m.shelf.type === "RECEIVING"
      ? "Receiving area"
      : m.shelf.type === "QUARANTINE"
        ? "Quarantine"
        : `Shelf ${m.shelf.code}`;
  return `${m.warehouse.name}, ${shelf}`;
}

export function StockMovementsTable({
  movements,
  companySlug,
}: {
  movements: TMovement[];
  companySlug: string;
}) {
  return (
    <DataTable
      caption="Stock movements"
      rows={joinMoves(movements)}
      columns={movementColumns(`/workspace/${companySlug}`)}
      getKey={({ movement }) => movement.id}
    />
  );
}

function movementColumns(base: string): TColumn<TMovementRow>[] {
  return [
    {
      key: "when",
      header: "When",
      cell: ({ movement }) => (
        <span className="text-caption-sm font-normal text-muted">
          {formatMoment(movement.createdAt)}
        </span>
      ),
    },
    {
      key: "product",
      header: "Product",
      phone: "title",
      cell: ({ movement }) => (
        <div className="flex items-center gap-2">
          <ProductTile name={movement.product.name} className="size-10" />
          <div className="min-w-0">
            <Link
              href={`${base}/inventory/${movement.product.id}`}
              className="font-semibold hover:underline"
            >
              {movement.product.name}
            </Link>
            <p className="text-caption-sm font-normal text-muted">
              {movement.batch?.batchNumber ?? "No batch"}
            </p>
          </div>
        </div>
      ),
    },
    { key: "from", header: "From", cell: (row) => <Endpoint row={row} side="from" base={base} /> },
    {
      key: "pieces",
      header: "Pieces",
      phone: "amount",
      className: "text-center md:min-w-32",
      cell: ({ movement }) => <Pieces movement={movement} />,
    },
    { key: "to", header: "To", cell: (row) => <Endpoint row={row} side="to" base={base} /> },
    {
      key: "by",
      header: "By",
      cell: ({ movement }) => movement.createdBy?.name ?? "Not recorded",
    },
  ];
}

const isMove = (m: TMovement) => m.movementType === "PUTAWAY" || m.movementType === "RELOCATE";

// Where the pieces came from or went: a shelf, or the paper that moved them.
function Endpoint(props: { row: TMovementRow; side: "from" | "to"; base: string }) {
  const { row, side, base } = props;
  const { movement, source } = row;
  const isHere = (side === "to") === movement.quantityDelta > 0;
  if (isHere) return <span className="font-semibold">{locationLabel(movement)}</span>;

  if (isMove(movement)) {
    const unknown = movement.quantityDelta > 0 ? "Another shelf" : "A shelf";
    const other = source
      ? locationLabel(source)
      : movement.movementType === "PUTAWAY" && side === "from"
        ? `${movement.warehouse.name}, Receiving area`
        : unknown;
    return <span className="font-semibold">{other}</span>;
  }

  const path = getReferencePath(movement.referenceType, movement.referenceId);
  const reference =
    movement.referenceNumber ??
    (movement.referenceType?.replaceAll("_", " ").toLowerCase() || "Not recorded");
  return path ? (
    <Link href={`${base}/${path}`} className="font-semibold text-primary-text hover:underline">
      {reference}
    </Link>
  ) : (
    <span className="font-semibold">{reference}</span>
  );
}

function Pieces(props: { movement: TMovement }) {
  const { movement } = props;
  const sign = isMove(movement) ? "" : movement.quantityDelta > 0 ? "+" : "−";
  const tone = isMove(movement)
    ? "text-pack-blue"
    : movement.quantityDelta > 0
      ? "text-success"
      : "text-warning";

  return (
    <div className={cn("flex flex-col items-center gap-1 text-center text-caption-sm", tone)}>
      <span>
        {movementLabels[movement.movementType]},{" "}
        <strong>
          {sign}
          {formatCount(Math.abs(movement.quantityDelta))}
        </strong>
      </span>
      <div className="flex w-full items-center max-md:hidden">
        <span className="h-px flex-1 bg-current" />
        <ArrowRight className="size-4 shrink-0" />
      </div>
    </div>
  );
}
