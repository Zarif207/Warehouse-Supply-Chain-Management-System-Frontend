import type { ReactNode } from "react";

type TPageHeaderProps = {
  title: string;
  subtitle?: string;
  // Page buttons, primary action last.
  actions?: ReactNode;
};

export function PageHeader(props: TPageHeaderProps) {
  const { title, subtitle, actions } = props;

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-page-title text-ink">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}
