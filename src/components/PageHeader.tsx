import type { ReactNode } from "react";

type TPageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
};

export function PageHeader(props: TPageHeaderProps) {
  const { title, description, actions } = props;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-display-lg">{title}</h1>
        {description && <p className="text-body-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}
