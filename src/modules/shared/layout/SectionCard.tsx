import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TSectionCardProps = {
  title?: string;
  description?: string;
  // Right side of the card header, usually a StatusChip or a link.
  actions?: ReactNode;
  // No padding around the content, so a table reaches the card edges.
  flush?: boolean;
  className?: string;
  children: ReactNode;
};

export function SectionCard(props: TSectionCardProps) {
  const { title, description, actions, flush = false, className, children } = props;
  const hasHeader = Boolean(title || description || actions);

  return (
    <section
      className={cn(
        "flex min-w-0 flex-col overflow-clip rounded-md border border-hairline bg-canvas",
        !flush && "gap-4 p-6",
        className,
      )}
    >
      {hasHeader && (
        <div className={cn("flex flex-wrap items-start justify-between gap-3", flush && "p-6")}>
          <div className="min-w-0">
            {title && <h2 className="text-section-title text-ink">{title}</h2>}
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}
