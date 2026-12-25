"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type TSkillNameFieldProps = {
  value: string;
  taken: string[];
  error?: string;
  onChange: (value: string) => void;
};

// The options open inside the form, not above it, so the modal grows and shrinks around them.
export function SkillNameField(props: TSkillNameFieldProps) {
  const { value, taken, error, onChange } = props;
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const options = catalog.filter(
    (name) => !taken.includes(name) && name.toLowerCase().includes(value.trim().toLowerCase()),
  );

  return (
    <div
      className="flex flex-col gap-2"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <Label htmlFor={id}>Skill name</Label>
      <div className="relative">
        <Input
          id={id}
          value={value}
          autoComplete="off"
          placeholder="e.g. Forklift driving"
          className="pr-11"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onFocus={() => setIsOpen(true)}
          onClick={() => setIsOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setIsOpen(true);
          }}
        />
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
      </div>
      <ShowIf condition={isOpen && options.length > 0}>
        <ul className="flex max-h-48 flex-col overflow-y-auto rounded-md border border-hairline py-1">
          {options.map((name) => (
            <li key={name}>
              <button
                type="button"
                className="w-full px-4 py-3 text-left text-body-sm hover:bg-surface-soft"
                // Keeps focus in the field, so the list does not close before the click lands.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(name);
                  setIsOpen(false);
                }}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </ShowIf>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

const catalog = [
  "Cold storage handling",
  "Cycle counting",
  "Forklift driving",
  "Packing and labelling",
  "Quality checking",
];
