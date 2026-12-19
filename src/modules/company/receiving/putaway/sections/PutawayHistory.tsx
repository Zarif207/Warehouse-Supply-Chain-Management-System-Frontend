import { formatCount } from "@/lib/formatNumber";
import type { TPutawayRecord } from "../putaway.types";

type TPutawayHistoryProps = {
  records: TPutawayRecord[];
};

export function PutawayHistory(props: TPutawayHistoryProps) {
  const { records } = props;

  return (
    <section className="flex flex-col gap-3" aria-labelledby="putaway-history-heading">
      <h2 id="putaway-history-heading" className="text-title-md">
        Put away in this session
      </h2>
      {records.length === 0 ? (
        <p className="rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
          Nothing has been put away yet.
        </p>
      ) : (
        <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
          {records.map((record) => (
            <li
              key={record.id}
              className="flex flex-col gap-1 p-4 text-body-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <span>
                {formatCount(record.quantity)} × {record.productName} → {record.place}
                {record.isQuarantine ? " (not sellable)" : " (available to sell)"}
              </span>
              <span className="text-muted">
                {record.receiptNumber} · {record.by} · {record.at}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
