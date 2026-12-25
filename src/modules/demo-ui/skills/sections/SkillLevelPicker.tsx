"use client";

import { Star } from "lucide-react";
import { useId } from "react";
import { FieldError } from "@/components/ui/field-error";

type TSkillLevelPickerProps = {
  // 0 means nothing is chosen yet.
  value: number;
  error?: string;
  onChange: (value: number) => void;
};

export function SkillLevelPicker(props: TSkillLevelPickerProps) {
  const { value, error, onChange } = props;
  const name = useId();

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-title-md">Skill level</legend>
      <p className="text-body-sm text-muted">Select a rating from 1 to 10.</p>
      <div className="grid grid-cols-5 gap-2">
        {levels.map((level) => (
          <label
            key={level}
            className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-surface-strong text-title-sm has-checked:bg-primary has-checked:text-on-primary has-focus-visible:ring-2 has-focus-visible:ring-ink"
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === level}
              onChange={() => onChange(level)}
            />
            <Star className="size-4" fill="currentColor" aria-hidden="true" />
            {level}
          </label>
        ))}
      </div>
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </fieldset>
  );
}

const levels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
