import { ChevronRight } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCount } from "@/lib/formatNumber";
import type { TDashboardTask, TUpNextItem } from "../dashboard.types";

type TStaffTasksSectionProps = {
  tasks: TDashboardTask[];
  upNext: TUpNextItem[];
  base: string;
};

export function StaffTasksSection(props: TStaffTasksSectionProps) {
  const { tasks, upNext, base } = props;

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tasks.map((task) => (
          <li key={task.id}>
            <StatCard
              label={task.label}
              value={formatCount(task.count)}
              hint={task.hint}
              href={`${base}/${task.segment}`}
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
        </CardContent>
      </Card>
    </div>
  );
}
