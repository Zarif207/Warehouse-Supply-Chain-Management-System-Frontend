"use client";

import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { DataSection } from "./DataSection";

export function SkillsSection() {
  return (
    <DataSection
      title="Skills"
      rows={skills}
      delay={1200}
      skeleton={
        <div className="flex h-42 flex-col justify-evenly">
          <Skeleton className="h-6" />
          <Skeleton className="h-6" />
          <Skeleton className="h-6 w-20" />
        </div>
      }
    >
      {(rows) => (
        <ul className="flex flex-col divide-y divide-hairline-soft">
          {rows.map((skill) => (
            <li key={skill.name} className="flex h-14 items-center justify-between">
              <span className="text-title-sm">{skill.name}</span>
              <span className="text-body-sm text-muted">{skill.level}/10</span>
            </li>
          ))}
          <li className="flex h-14 items-center">
            <Link href="#skills" className="text-title-sm underline underline-offset-4">
              View all
            </Link>
          </li>
        </ul>
      )}
    </DataSection>
  );
}

const skills = [
  { name: "Cycle counting", level: 5 },
  { name: "Forklift driving", level: 8 },
];
