import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";

type TCrumb = { label: string; href: string };

type TPageHeaderProps = {
  title: string;
  // One line of real facts. Pass a skeleton here while the numbers load.
  description?: ReactNode;
  actions?: ReactNode;
  // Only on a detail page: the pages above this one.
  crumbs?: TCrumb[];
  // A status pill beside the title.
  badge?: ReactNode;
};

// The top of every page: title, one line, the main action at the right (UI-01).
export function PageHeader(props: TPageHeaderProps) {
  const { title, description, actions, crumbs, badge } = props;

  return (
    <Panel className="flex flex-col gap-4 px-4 py-6 sm:px-8 md:flex-row md:flex-wrap md:items-center md:justify-between">
      <div className="flex min-w-0 flex-col gap-1 md:min-w-72 md:flex-1">
        {crumbs ? <Breadcrumbs items={crumbs} current={title} /> : null}
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-display-xl text-balance break-words">{title}</h1>
          {badge}
        </div>
        <ShowIf condition={description !== undefined}>
          <div className="text-body-sm text-muted">{description}</div>
        </ShowIf>
      </div>
      <ShowIf condition={actions !== undefined}>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:shrink-0">
          {actions}
        </div>
      </ShowIf>
    </Panel>
  );
}

function Breadcrumbs(props: { items: TCrumb[]; current: string }) {
  const { items, current } = props;
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-caption-sm text-muted">
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-1.5">
            <Link href={item.href} className="rounded-xs underline-offset-4 hover:underline">
              {item.label}
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page" className="text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
}
