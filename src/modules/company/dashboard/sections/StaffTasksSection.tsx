import { CircleCheck, ChevronRight } from "lucide-react";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { StatCard } from "@/components/StatCard";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { useArrivals } from "../../receiving/services/receiving.service.hooks";
import { useTasks } from "../../tasks/services/tasks.service.hooks";
import { buildTaskGroups, compareTasks } from "../../tasks/task-groups";
import { TaskArt } from "../../tasks/sections/TaskArt";
import type { useStaffDashboard } from "../services/dashboard.service.hooks";

type TStaffTasksSectionProps = {
  dashboard: ReturnType<typeof useStaffDashboard>;
  base: string;
  memberId: string;
};

export function StaffTasksSection(props: TStaffTasksSectionProps) {
  const { dashboard, base, memberId } = props;
  const tasks = useTasks();
  const arrivals = useArrivals();
  const ordered = tasks.data
    ? buildTaskGroups(tasks.data, { today: todayInDhaka(), arrivals: arrivals.data, memberId })
        .flatMap((group) => group.items)
        .toSorted(compareTasks)
    : [];
  const next = ordered[0];
  const later = ordered.slice(1, 4);
  const counts = dashboard.data?.counts;
  const figures = [
    {
      label: "Goods to receive",
      value: counts?.goodsToReceive,
      hint: "At the dock",
      path: "receiving",
    },
    {
      label: "Orders to pick",
      value: counts?.ordersToPick,
      hint: "For your warehouse",
      path: "picking",
    },
    { label: "My deliveries", value: counts?.myDeliveries, hint: "To the shops", path: "dispatch" },
    {
      label: "My sales orders",
      value: counts?.myOpenSalesOrders,
      hint: "Open orders",
      path: "sales-orders",
    },
  ];

  return (
    <>
      {tasks.isError ? (
        <ErrorState error={tasks.error} onRetry={() => tasks.refetch()} />
      ) : (
        <CustomSuspense
          isLoading={tasks.isPending}
          fallback={<Skeleton className="h-60 rounded-md" />}
        >
          <NoResultFoundWrapper
            data={ordered}
            fallback={
              <Panel>
                <div className="flex items-center gap-4 p-6">
                  <CircleCheck className="size-10 text-success" />
                  <div>
                    <h2 className="text-board">Nothing to do right now. Good work.</h2>
                    <p className="text-body-sm text-muted">
                      New tasks appear here as work arrives.
                    </p>
                  </div>
                </div>
              </Panel>
            }
          >
            {next ? (
              <Panel className="overflow-hidden">
                <div className="flex items-end justify-between gap-4 bg-primary px-5 pt-5 text-on-primary sm:px-8 sm:pt-7">
                  <div className="min-w-0 pb-5">
                    <p className="font-semibold">Do this next</p>
                    <h2 className="mt-2 text-display-lg break-words">
                      {next.action === "Start counting" ? "Receive goods" : next.action}
                    </h2>
                    <p className="mt-2 text-fact break-words">{next.title}</p>
                    <p className="mt-2 text-body-sm">
                      {next.meta} · {next.status}
                    </p>
                    <p className="mt-1 text-body-sm">{next.detail}</p>
                  </div>
                  <TaskArt item={next} className="size-24 sm:size-36" />
                </div>
                <div className="road h-4" />
                <div className="flex flex-wrap justify-end gap-3 p-4 sm:px-8">
                  <BaseButton variant="secondary" asChild>
                    <Link href={`${base}/my-tasks`}>All my tasks</Link>
                  </BaseButton>
                  <BaseButton asChild>
                    <Link href={`${base}/${next.segment}`}>{next.action}</Link>
                  </BaseButton>
                </div>
              </Panel>
            ) : null}
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}

      {dashboard.isError ? (
        <ErrorState error={dashboard.error} onRetry={() => dashboard.refetch()} />
      ) : (
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {figures.map((figure) => (
            <div key={figure.path} className="min-w-0">
              <CustomSuspense
                isLoading={dashboard.isPending}
                fallback={
                  <Panel className="flex flex-col gap-3 p-4">
                    <p className="text-body-sm text-muted">{figure.label}</p>
                    <Skeleton className="h-9 w-14" />
                  </Panel>
                }
              >
                <StatCard
                  label={figure.label}
                  value={figure.value === undefined ? "Not available" : formatCount(figure.value)}
                  hint={figure.hint}
                  href={`${base}/${figure.path}`}
                />
              </CustomSuspense>
            </div>
          ))}
        </div>
      )}
      <Panel className="p-5 sm:p-6">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-board">After that</h2>
          <BaseButton asChild variant="secondary" size="sm">
            <Link href={`${base}/my-tasks`}>My tasks</Link>
          </BaseButton>
        </header>
        {tasks.isError ? (
          <p className="text-body-sm text-muted">Task list unavailable.</p>
        ) : (
          <CustomSuspense isLoading={tasks.isPending} fallback={<Skeleton className="h-36" />}>
            <NoResultFoundWrapper
              data={later}
              fallback={<p className="text-body-sm text-muted">No other tasks wait.</p>}
            >
              <ul className="flex flex-col gap-2">
                {later.map((item) => (
                  <li key={`${item.kind}-${item.id}`}>
                    <Link
                      href={`${base}/${item.segment}`}
                      className="flex items-center gap-3 rounded-md p-3 shadow-card hover:bg-surface-soft"
                    >
                      <TaskArt item={item} className="size-12" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-body-sm text-muted">
                          {item.meta} · {item.detail}
                        </p>
                      </div>
                      <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </NoResultFoundWrapper>
          </CustomSuspense>
        )}
      </Panel>
    </>
  );
}
