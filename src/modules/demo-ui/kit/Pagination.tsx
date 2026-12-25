import { ChevronLeft, ChevronRight } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";

type TPaginationProps = {
  page: number;
  pageSize: number;
  total: number;
  // What one row is, in the plural: "orders".
  noun: string;
  onChange: (page: number) => void;
};

export function Pagination(props: TPaginationProps) {
  const { page, pageSize, total, noun, onChange } = props;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const first = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-body-sm text-muted tabular-nums" aria-live="polite">
        {first} to {last} of {total} {noun}
      </p>
      <div className="flex items-center gap-1">
        <BaseButton
          variant="ghost"
          size="icon"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeft aria-hidden="true" />
        </BaseButton>
        {Array.from({ length: pages }, (_, index) => index + 1).map((item) => (
          <BaseButton
            key={item}
            variant={item === page ? "soft" : "ghost"}
            size="icon"
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            className="text-caption tabular-nums aria-[current]:font-bold"
            onClick={() => onChange(item)}
          >
            {item}
          </BaseButton>
        ))}
        <BaseButton
          variant="ghost"
          size="icon"
          aria-label="Next page"
          disabled={page === pages}
          onClick={() => onChange(page + 1)}
        >
          <ChevronRight aria-hidden="true" />
        </BaseButton>
      </div>
    </nav>
  );
}
