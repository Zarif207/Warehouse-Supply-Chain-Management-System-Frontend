"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import type { TSkill } from "../useDemoSkills";
import { SKILL_PAGES } from "./skillModalPages";

// The card, its title and the Add button never wait for data. Only the list area does.
export function SkillsCard(props: { skills: TSkill[]; isLoading: boolean }) {
  const { skills, isLoading } = props;
  const { open } = useMultipageModalSelector();

  return (
    <section className="rounded-md bg-canvas">
      <header className="flex items-center justify-between gap-4 border-b border-hairline-soft px-5 py-5 sm:px-8">
        <h2 className="text-display-lg">
          All skills
          <ShowIf condition={!isLoading}>
            <span className="font-normal text-muted"> {skills.length}</span>
          </ShowIf>
        </h2>
        <BaseButton variant="primary" onClick={() => open(SKILL_PAGES.add)}>
          <Plus aria-hidden="true" />
          Add
        </BaseButton>
      </header>

      <SmoothResizeWrapper>
        <div className="p-5 sm:p-8">
          <CustomSuspense isLoading={isLoading} fallback={<SkillsSkeleton />}>
            <NoResultFoundWrapper data={skills} title="No skills yet">
              <ul className={gridClassName}>
                {skills.map((skill) => (
                  <SkillRow key={skill.name} skill={skill} />
                ))}
              </ul>
            </NoResultFoundWrapper>
          </CustomSuspense>
        </div>
      </SmoothResizeWrapper>
    </section>
  );
}

function SkillRow(props: { skill: TSkill }) {
  const { skill } = props;
  const { open } = useMultipageModalSelector();

  return (
    <li className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="min-w-0 flex-1 text-title-sm">{skill.name}</span>
        <span className="text-body-sm text-muted">{skill.level}/10</span>
        <BaseButton
          variant="ghost"
          size="icon"
          aria-label={`Edit ${skill.name}`}
          onClick={() => open(SKILL_PAGES.edit, skill)}
        >
          <Pencil aria-hidden="true" />
        </BaseButton>
        <BaseButton
          variant="ghost"
          size="icon"
          aria-label={`Remove ${skill.name}`}
          onClick={() => open(SKILL_PAGES.remove, skill)}
        >
          <Trash2 aria-hidden="true" />
        </BaseButton>
      </div>
      <progress
        value={skill.level}
        max={10}
        aria-label={skill.name}
        className="h-2 w-full appearance-none overflow-hidden rounded-full bg-surface-strong [&::-moz-progress-bar]:bg-ink [&::-webkit-progress-bar]:bg-surface-strong [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-ink"
      />
    </li>
  );
}

// One block per row, not one for every label and bar.
function SkillsSkeleton() {
  return (
    <div className={gridClassName}>
      {["first", "second", "third", "fourth"].map((key) => (
        <Skeleton key={key} className="h-14" />
      ))}
    </div>
  );
}

const gridClassName = "grid gap-x-12 gap-y-6 md:grid-cols-2";
