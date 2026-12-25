"use client";

import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Skeleton } from "@/components/ui/skeleton";
import { useDemoRows } from "../useDemoRows";

export function StatsSection() {
  return (
    <section className="grid grid-cols-2 gap-6 rounded-md bg-canvas p-5 sm:p-8 md:grid-cols-4 md:divide-x md:divide-hairline-soft">
      {stats.map((stat) => (
        <StatTile key={stat.label} {...stat} />
      ))}
    </section>
  );
}

// Each number has its own endpoint; the tile and its label never wait.
function StatTile(props: (typeof stats)[number]) {
  const { label, value, delay } = props;
  const query = useDemoRows(label, [value], delay);

  return (
    <div className="flex flex-col gap-1 md:not-first:pl-6">
      <span className="text-body-sm text-muted">{label}</span>
      <CustomSuspense isLoading={query.isPending} fallback={<Skeleton className="h-10 w-16" />}>
        <span className="h-10 text-display-xl tabular-nums">{query.data?.[0]}</span>
      </CustomSuspense>
    </div>
  );
}

const stats = [
  { label: "Work hours", value: "142h", delay: 900 },
  { label: "Tasks done", value: "38", delay: 1800 },
  { label: "In progress", value: "2", delay: 600 },
  { label: "Leave left", value: "13", delay: 3000 },
];
