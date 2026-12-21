"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCount } from "@/lib/formatNumber";
import type { TReorderSuggestion } from "../purchase-orders.types";
import { useReorderSuggestions } from "../services/purchase-orders.service.hooks";

type TReorderSuggestionsProps = {
  onDraft: (suggestion: TReorderSuggestion) => void;
};

// The backend works out what to order from sales, lead time and stock; this panel only lists the
// products that need ordering now and starts a draft for one of them.
export function ReorderSuggestions(props: TReorderSuggestionsProps) {
  const { onDraft } = props;
  const suggestionsQuery = useReorderSuggestions();

  if (suggestionsQuery.isPending) return <Skeleton className="h-24 w-full" aria-busy="true" />;
  if (suggestionsQuery.isError) return null;

  const urgent = (suggestionsQuery.data.pages[0]?.data ?? [])
    .filter((item) => item.orderNow && item.supplier)
    .slice(0, 4);
  if (urgent.length === 0) return null;

  return (
    <section
      aria-labelledby="reorder-heading"
      className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6"
    >
      <h2 id="reorder-heading" className="text-title-md">
        Order these now
      </h2>
      <ul className="grid gap-3 md:grid-cols-2">
        {urgent.map((item) => (
          <li
            key={`${item.product.id}-${item.warehouse.id}`}
            className="flex items-center justify-between gap-3 rounded-md bg-surface-soft p-4"
          >
            <span className="flex min-w-0 flex-col">
              <span className="text-title-sm">{item.product.name}</span>
              <span className="text-body-sm text-muted">
                {item.warehouse.name} ·{" "}
                {item.daysLeft === null ? "no sales yet" : `${item.daysLeft} days left`} · order{" "}
                {formatCount(item.suggestedQuantity)} from {item.supplier?.name}
              </span>
            </span>
            <Button variant="secondary" size="sm" onClick={() => onDraft(item)}>
              Start draft
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
