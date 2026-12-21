import { ChevronRight } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCount } from "@/lib/formatNumber";
import type { TTaskGroup } from "../../tasks/task-groups";

type TStaffTasksSectionProps = {
  groups: TTaskGroup[];
  base: string;
};

const UP_NEXT = 5;

export function StaffTasksSection(props: TStaffTasksSectionProps) {
  const { groups, base } = props;
  const upNext = groups.flatMap((group) => group.items).slice(0, UP_NEXT);

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {groups.map((group) => (
          <li key={group.id}>
            <StatCard
              label={group.label}
              value={formatCount(group.items.length)}
              hint={group.hint}
              href={`${base}/${group.segment}`}
            />
          </li>
        ))}
      </ul>

      <Card>
        <CardHeader>
          <CardTitle className="text-display-sm">Up next</CardTitle>
          <CardDescription>Your next jobs, in the order to do them.</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          {upNext.length === 0 ? (
            <p className="text-body-sm text-muted">Nothing to do right now.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-hairline-soft">
              {upNext.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`${base}/${item.segment}`}
                    prefetch={false}
                    className="flex items-center gap-4 py-4 hover:bg-surface-soft"
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="text-title-sm">{item.title}</span>
                      <span className="text-body-sm text-muted">{item.meta}</span>
                    </span>
                    <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
