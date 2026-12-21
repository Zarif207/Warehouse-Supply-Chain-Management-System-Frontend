import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { isInQuarantine } from "../returns-summary";
import type { TReturn } from "../returns.types";

type TReturnsListProps = {
  returns: TReturn[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function ReturnsList(props: TReturnsListProps) {
  const { returns, selectedId, onSelect } = props;

  return (
    <ul className="min-w-0 divide-y divide-hairline rounded-md border border-hairline bg-canvas">
      {returns.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            aria-pressed={item.id === selectedId}
            onClick={() => onSelect(item.id)}
            className={cn(
              "flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-surface-soft",
              item.id === selectedId && "bg-surface-soft",
            )}
          >
            <span className="flex min-w-0 flex-col">
              <span className="text-title-sm">{item.returnNumber}</span>
              <span className="text-body-sm text-muted">
                {item.shop.name} · {item.salesOrder.soNumber} ·{" "}
                {formatDate(item.createdAt.slice(0, 10))}
              </span>
            </span>
            {isInQuarantine(item) ? (
              <Badge variant="error" className="shrink-0">
                In quarantine
              </Badge>
            ) : (
              <Badge variant="neutral" className="shrink-0">
                Decided
              </Badge>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}
