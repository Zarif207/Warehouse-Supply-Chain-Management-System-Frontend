"use client";

import { ChevronRight } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { ErrorState } from "@/components/ErrorState";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { buildTaskGroups } from "../task-groups";
import { useTasks } from "../services/tasks.service.hooks";

type TTasksSectionProps = { base: string };

export function TasksSection(props: TTasksSectionProps) {
  const { base } = props;
  const tasksQuery = useTasks();

  if (tasksQuery.isPending) return <Skeleton className="h-96 w-full" aria-busy="true" />;
  if (tasksQuery.isError) {
    return <ErrorState message={tasksQuery.error.message} onRetry={() => tasksQuery.refetch()} />;
  }

  return (
    <div className="flex flex-col gap-6">
      {buildTaskGroups(tasksQuery.data).map((group) => (
        <Card key={group.id}>
          <CardHeader>
            <CardTitle>
              {group.label} · {group.items.length}
            </CardTitle>
            <CardDescription>{group.hint}</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            {group.items.length === 0 ? (
              <p className="pt-4 text-body-sm text-muted">Nothing to do here.</p>
            ) : (
              <ul className="flex flex-col divide-y divide-hairline-soft">
                {group.items.map((item) => (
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
      ))}
    </div>
  );
}
