"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { DataSection } from "./DataSection";

export function ScheduleSection() {
  return (
    <DataSection
      title="This week"
      rows={days}
      delay={3600}
      skeleton={
        <div className="flex flex-col">
          {days.map((day) => (
            <div key={day.day} className="flex h-14 items-center">
              <Skeleton className="h-6 w-full" />
            </div>
          ))}
        </div>
      }
    >
      {(rows) => (
        <ul className="flex flex-col divide-y divide-hairline-soft">
          {rows.map((day) => (
            <li key={day.day} className="flex h-14 items-center justify-between">
              <span className="text-title-sm">{day.day}</span>
              <span className="text-body-sm text-muted">{day.shift}</span>
            </li>
          ))}
        </ul>
      )}
    </DataSection>
  );
}

const days = [
  { day: "Sunday", shift: "9:00 to 17:00" },
  { day: "Monday", shift: "9:00 to 17:00" },
  { day: "Tuesday", shift: "Off" },
  { day: "Wednesday", shift: "13:00 to 21:00" },
  { day: "Thursday", shift: "9:00 to 17:00" },
];
