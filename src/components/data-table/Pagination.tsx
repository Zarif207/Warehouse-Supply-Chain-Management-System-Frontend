import { ChevronLeft, ChevronRight } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";

type TPaginationProps = {
  page: number;
  limit: number;
  total: number;
  onChange: (page: number) => void;
};

export function Pagination(props: TPaginationProps) {
  const { page, limit, total, onChange } = props;
  const pages = Math.max(1, Math.ceil(total / limit));
  const first = total === 0 ? 0 : Math.min((page - 1) * limit + 1, total);
  const last = Math.min(page * limit, total);

  return (
    <nav
      aria-label="Pages"
      className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline-soft px-4 py-3 text-body-sm text-muted tabular-nums sm:px-6"
    >
      <p aria-live="polite">
        Showing {first} to {last} of {total}
      </p>
      <div className="flex items-center gap-2">
        <BaseButton
          variant="secondary"
          size="icon"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeft aria-hidden="true" />
        </BaseButton>
        <span className="px-1 text-ink">
          {page} of {pages}
        </span>
        <BaseButton
          variant="secondary"
          size="icon"
          aria-label="Next page"
          disabled={page >= pages}
          onClick={() => onChange(page + 1)}
        >
          <ChevronRight aria-hidden="true" />
        </BaseButton>
      </div>
    </nav>
  );
}
