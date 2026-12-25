"use client";

import { RotateCw } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { successErrorModalPages } from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { PageHeading } from "../kit/Headings";
import { SkillsCard } from "./sections/SkillsCard";
import { skillModalPages } from "./sections/skillModalPages";
import { useDemoSkills } from "./useDemoSkills";

export function SkillsDemoHomeLayout() {
  const { skills, isLoading, reload, save, remove } = useDemoSkills();

  return (
    <>
      <PageHeading
        title="Skills"
        description="Titles and buttons stay while the list loads."
        actions={
          <BaseButton variant="soft" onClick={reload}>
            <RotateCw aria-hidden="true" />
            Show loading again
          </BaseButton>
        }
      />
      <MultipageModal>
        <SkillsCard skills={skills} isLoading={isLoading} />
        {skillModalPages({ skills, onSave: save, onRemove: remove })}
        {successErrorModalPages()}
      </MultipageModal>
    </>
  );
}
