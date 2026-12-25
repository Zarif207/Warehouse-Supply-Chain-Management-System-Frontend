"use client";

import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import {
  useMultipageModalPayload,
  useMultipageModalSelector,
} from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import type { TSkill } from "../useDemoSkills";
import { RemoveSkillForm } from "./RemoveSkillForm";
import { SkillForm } from "./SkillForm";

export const SKILL_PAGES = { add: "add", edit: "edit", remove: "remove" } as const;

type TSkillPagesProps = {
  skills: TSkill[];
  onSave: (skill: TSkill, previousName?: string) => void;
  onRemove: (name: string) => void;
};

// Call it as a function inside <MultipageModal>, so the modal can see the pages.
export function skillModalPages(props: TSkillPagesProps) {
  const { skills, onSave, onRemove } = props;
  return (
    <>
      <MultipageModal.Page id={SKILL_PAGES.add} title="Add skill">
        <SkillForm skills={skills} onSave={onSave} />
      </MultipageModal.Page>
      <MultipageModal.Page id={SKILL_PAGES.edit} title="Edit skill">
        <EditPage skills={skills} onSave={onSave} />
      </MultipageModal.Page>
      <MultipageModal.Page id={SKILL_PAGES.remove} title="Remove this skill?">
        <RemovePage onRemove={onRemove} />
      </MultipageModal.Page>
    </>
  );
}

function EditPage(props: Pick<TSkillPagesProps, "skills" | "onSave">) {
  const skill = useMultipageModalPayload<TSkill>(SKILL_PAGES.edit);
  if (!skill) return null;
  return <SkillForm {...props} initial={skill} />;
}

function RemovePage(props: Pick<TSkillPagesProps, "onRemove">) {
  const skill = useMultipageModalPayload<TSkill>(SKILL_PAGES.remove);
  const { close } = useMultipageModalSelector();
  if (!skill) return null;
  return <RemoveSkillForm name={skill.name} onCancel={close} onRemove={props.onRemove} />;
}
