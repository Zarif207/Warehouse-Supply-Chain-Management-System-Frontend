import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { shelfStateLabels } from "../shelf-state";
import { useShelf } from "../services/warehouses.service.hooks";

type TShelfPanelProps = {
  shelfId: string;
  base: string;
};

export function ShelfPanel(props: TShelfPanelProps) {
  const { shelfId, base } = props;
  const shelfQuery = useShelf(shelfId);

  if (shelfQuery.isPending) return <Skeleton className="h-64 w-full" aria-busy="true" />;
  if (shelfQuery.isError) {
    return (
      <p className="rounded-md border border-hairline bg-canvas p-6 text-body-sm">
        {shelfQuery.error.message}
      </p>
    );
  }
  const shelf = shelfQuery.data;

  return (
    <section
      aria-labelledby="shelf-heading"
      className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6"
    >
      <div className="flex flex-col gap-2">
        <h2 id="shelf-heading" className="text-title-md">
          Shelf {shelf.code}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={shelf.state === "BLOCKED" ? "error" : "neutral"}>
            {shelfStateLabels[shelf.state]}
          </Badge>
          <span className="text-body-sm text-muted">{formatCount(shelf.pieces)} pieces</span>
        </div>
        <p className="text-body-sm text-muted">
          {shelf.warehouse.name} ·{" "}
          {shelf.lastCountedAt
            ? `last counted ${formatDate(shelf.lastCountedAt)}`
            : "never counted"}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-title-sm">What is inside</h3>
        {shelf.contents.length === 0 ? (
          <p className="text-body-sm text-muted">Nothing is stored here.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {shelf.contents.map((item) => (
              <li key={item.stockBalanceId} className="flex flex-col text-body-sm">
                <span className="text-title-sm">{item.product.name}</span>
                <span className="text-muted">
                  {item.batch ? (
                    <Link href={`${base}/batches/${item.batch.id}`} className="hover:underline">
                      Batch {item.batch.batchNumber}
                    </Link>
                  ) : (
                    "No batch"
                  )}
                  {item.batch?.expiryDate && ` · exp ${formatDate(item.batch.expiryDate)}`}
                  {" · "}
                  {formatCount(item.onHand)} on hand
                  {item.reserved > 0 && `, ${formatCount(item.reserved)} reserved`}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        href={`${base}/stock-adjustments`}
        className="w-fit text-body-sm font-medium text-ink hover:underline"
      >
        Count this shelf
      </Link>
    </section>
  );
}
