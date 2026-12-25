"use client";

import { useQueryClient } from "@tanstack/react-query";
import { RotateCw } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { PageHeading } from "../kit/Headings";
import { ScheduleSection } from "./sections/ScheduleSection";
import { SkillsSection } from "./sections/SkillsSection";
import { StatsSection } from "./sections/StatsSection";
import { TasksSection } from "./sections/TasksSection";
import { DEMO_PROFILE_KEY } from "./useDemoRows";

export function ProfileDemoHomeLayout() {
  const queryClient = useQueryClient();
  const reload = () => queryClient.resetQueries({ queryKey: [DEMO_PROFILE_KEY] });

  return (
    <>
      <PageHeading
        title="Sadia Rahman"
        description="Manager, Dhaka warehouse"
        actions={
          <BaseButton variant="soft" onClick={reload}>
            <RotateCw aria-hidden="true" />
            Show loading again
          </BaseButton>
        }
      />
      <StatsSection />
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <TasksSection />
          <SkillsSection />
        </div>
        <ScheduleSection />
      </div>
    </>
  );
}
