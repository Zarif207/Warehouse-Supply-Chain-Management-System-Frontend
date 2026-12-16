import type { ReactNode } from "react";

type TEmptyStateProps = {
  title: string;
  text: string;
  // Usually one button or Link, such as "Add shop" or "Clear filters".
  action?: ReactNode;
};

// The request worked and there is nothing to show. For a failed request use SectionError.
export function EmptyState(props: TEmptyStateProps) {
  const { title, text, action } = props;

  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <p className="text-section-title text-ink">{title}</p>
      <p className="mt-1.5 max-w-md text-sm text-muted">{text}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
