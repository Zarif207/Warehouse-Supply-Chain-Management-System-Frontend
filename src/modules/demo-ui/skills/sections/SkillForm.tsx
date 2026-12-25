"use client";

import { useState, type FormEvent } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { MODAL_KEYS } from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import type { TSkill } from "../useDemoSkills";
import { SkillLevelPicker } from "./SkillLevelPicker";
import { SkillNameField } from "./SkillNameField";

type TSkillFormProps = {
  skills: TSkill[];
  initial?: TSkill;
  onSave: (skill: TSkill, previousName?: string) => void;
};

export function SkillForm(props: TSkillFormProps) {
  const { skills, initial, onSave } = props;
  const { close, goTo } = useMultipageModalSelector();
  const [name, setName] = useState(initial?.name ?? "");
  const [level, setLevel] = useState(initial?.level ?? 0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const taken = skills.map((skill) => skill.name).filter((item) => item !== initial?.name);
  const trimmed = name.trim();
  const isTaken = taken.some((item) => item.toLowerCase() === trimmed.toLowerCase());
  const nameError = getNameError(trimmed, isTaken);
  const levelError = level === 0 ? "Please select a rating" : undefined;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitted(true);
    if (nameError || levelError) return;
    onSave({ name: trimmed, level }, initial?.name);
    goTo(MODAL_KEYS.success, { title: initial ? "Skill updated" : "Skill added" });
  };

  return (
    <form onSubmit={submit} noValidate>
      <MultipageModal.Body>
        <SkillNameField
          value={name}
          taken={taken}
          error={isSubmitted ? nameError : undefined}
          onChange={setName}
        />
        <SkillLevelPicker
          value={level}
          error={isSubmitted ? levelError : undefined}
          onChange={setLevel}
        />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="soft" onClick={close}>
          Cancel
        </BaseButton>
        <BaseButton type="submit">{initial ? "Save changes" : "Add skill"}</BaseButton>
      </MultipageModal.Footer>
    </form>
  );
}

function getNameError(name: string, isTaken: boolean) {
  if (!name) return "Skill name is required";
  return isTaken ? "This person already has that skill" : undefined;
}
