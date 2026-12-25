import type { ReactNode } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";

type THeadingProps = {
  title: ReactNode;
  // Only when it adds something the title does not say.
  description?: ReactNode;
  actions?: ReactNode;
};

// An h2 because the demo is one page and already has its h1. `above` takes the breadcrumbs, `below` takes a status or the main facts.
export function PageHeading(props: THeadingProps & { above?: ReactNode; below?: ReactNode }) {
  const { title, description, actions, above, below } = props;
  return (
    <header className="flex flex-col gap-3">
      {above}
      <div
        className={cn(
          "flex flex-col gap-4 md:flex-row md:justify-between",
          description === undefined && below === undefined ? "md:items-center" : "md:items-start",
        )}
      >
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="text-display-xl text-balance break-words">{title}</h2>
          <ShowIf condition={description !== undefined}>
            <p className="max-w-3xl text-body-md text-pretty text-muted">{description}</p>
          </ShowIf>
          <ShowIf condition={below !== undefined}>
            <div className="pt-2">{below}</div>
          </ShowIf>
        </div>
        <ShowIf condition={actions !== undefined}>
          <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
        </ShowIf>
      </div>
    </header>
  );
}

export function SectionHeading(props: THeadingProps) {
  const { title, description, actions } = props;
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:justify-between",
        description === undefined ? "sm:items-center" : "sm:items-start",
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-display-lg text-balance">{title}</h2>
        <ShowIf condition={description !== undefined}>
          <p className="max-w-2xl text-body-md text-pretty text-muted">{description}</p>
        </ShowIf>
      </div>
      <ShowIf condition={actions !== undefined}>
        <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
      </ShowIf>
    </div>
  );
}

type TPanelHeadingProps = THeadingProps & { count?: number };

// The title bar of a panel: bold title, its actions, and a line across the whole panel.
export function PanelHeading(props: TPanelHeadingProps) {
  const { title, description, count, actions } = props;
  return (
    <div className="-mx-5 -mt-1 flex flex-col gap-4 border-b border-hairline-soft px-5 pb-5 sm:-mx-8 sm:-mt-2 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="text-display-lg">
          {title}
          <ShowIf condition={count !== undefined}>
            <span className="text-muted"> ({count})</span>
          </ShowIf>
        </h3>
        <ShowIf condition={description !== undefined}>
          <p className="text-body-md text-muted">{description}</p>
        </ShowIf>
      </div>
      <ShowIf condition={actions !== undefined}>
        <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
      </ShowIf>
    </div>
  );
}
