"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { DataSection } from "./DataSection";

export function TasksSection() {
  return (
    <DataSection
      title="Ongoing tasks"
      rows={tasks}
      delay={2400}
      showCount
      skeleton={
        <div className="flex flex-col">
          <SkeletonRow />
          <SkeletonRow />
        </div>
      }
    >
      {(rows) => (
        <ul className={listClassName}>
          {rows.map((task) => (
            <li key={task.name} className="flex h-18 flex-col justify-center">
              <span className="text-title-md">{task.name}</span>
              <span className="text-body-sm text-muted">{task.place}</span>
            </li>
          ))}
        </ul>
      )}
    </DataSection>
  );
}

const listClassName = "flex flex-col divide-y divide-hairline-soft";

function SkeletonRow() {
  return (
    <div className="flex h-18 items-center">
      <Skeleton className="h-10 w-full" />
    </div>
  );
}

const tasks = [
  { name: "Put away GRN-0042", place: "Dhaka, zone A" },
  { name: "Pick SO-0118", place: "Dhaka, zone C" },
];
