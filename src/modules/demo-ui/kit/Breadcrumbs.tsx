import { ChevronRight } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";

type TCrumb = { label: string; href?: string };

// Only from the second level down. The current page is the title right below, so the trail stops at
// its parent.
export function Breadcrumbs(props: { items: TCrumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-body-sm text-muted">
        {props.items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ShowIf condition={index > 0}>
              <ChevronRight className="size-4 text-muted" aria-hidden="true" />
            </ShowIf>
            <Link
              href={item.href ?? "#"}
              className="rounded-xs py-1 underline-offset-4 hover:text-ink hover:underline"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
