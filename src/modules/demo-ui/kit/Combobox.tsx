"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Check, ChevronDown, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";

export type TComboboxOption = { value: string; label: string; detail?: string };

type TComboboxProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  options: TComboboxOption[];
  values: string[];
  onChange: (values: string[]) => void;
  // Several values: the list stays open and the choices show as chips under the field.
  isMultiple?: boolean;
  placeholder: string;
};

// A select you can type in. Use it from about ten options; below that `Select` is faster.
export function Combobox(props: TComboboxProps) {
  const { options, values, onChange, isMultiple = false, placeholder, ...field } = props;
  const listId = useId();
  const anchorRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(0);

  const term = search.trim().toLowerCase();
  const visible = options.filter((option) =>
    `${option.label} ${option.detail ?? ""}`.toLowerCase().includes(term),
  );
  const chosen = options.filter((option) => values.includes(option.value));
  const chosenLabel = isMultiple ? "" : (chosen[0]?.label ?? "");
  const activeId = `${listId}-${active}`;

  useEffect(() => {
    if (isOpen) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId, isOpen]);

  const close = () => {
    setIsOpen(false);
    setSearch("");
    setActive(0);
  };

  const pick = (option: TComboboxOption) => {
    if (!isMultiple) {
      onChange([option.value]);
      close();
      return;
    }
    onChange(
      values.includes(option.value)
        ? values.filter((value) => value !== option.value)
        : [...values, option.value],
    );
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((active + step + visible.length) % Math.max(visible.length, 1));
    }
    if (event.key === "Enter" && isOpen) {
      event.preventDefault();
      const option = visible[active];
      if (option) pick(option);
    }
    if (event.key === "Tab") close();
  };

  return (
    <div className="flex flex-col gap-3">
      <PopoverPrimitive.Root open={isOpen} onOpenChange={(open) => !open && close()}>
        <PopoverPrimitive.Anchor asChild>
          <div ref={anchorRef} className="relative">
            <Input
              {...field}
              role="combobox"
              autoComplete="off"
              aria-expanded={isOpen}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={isOpen && visible.length > 0 ? activeId : undefined}
              value={isOpen ? search : chosenLabel}
              placeholder={chosenLabel || placeholder}
              className="pr-12"
              onClick={() => setIsOpen(true)}
              onKeyDown={handleKeyDown}
              onChange={(event) => {
                setSearch(event.target.value);
                setActive(0);
                setIsOpen(true);
              }}
            />
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted"
            />
          </div>
        </PopoverPrimitive.Anchor>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={6}
            collisionPadding={8}
            onOpenAutoFocus={(event) => event.preventDefault()}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => {
              if (anchorRef.current?.contains(event.target as Node)) event.preventDefault();
            }}
            className="z-50 max-h-72 w-(--radix-popover-trigger-width) overflow-y-auto rounded-md border border-hairline bg-canvas p-2 text-ink shadow-float"
          >
            <ul id={listId} role="listbox" aria-multiselectable={isMultiple || undefined}>
              {visible.map((option, index) => (
                <Option
                  key={option.value}
                  id={`${listId}-${index}`}
                  option={option}
                  isActive={index === active}
                  isSelected={values.includes(option.value)}
                  onHover={() => setActive(index)}
                  onPick={() => pick(option)}
                />
              ))}
            </ul>
            <ShowIf condition={visible.length === 0}>
              <p role="status" className="px-3 py-2.5 text-body-sm text-muted">
                Nothing matches “{search}”.
              </p>
            </ShowIf>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
      <ShowIf condition={isMultiple && chosen.length > 0}>
        <ul className="flex flex-wrap gap-2">
          {chosen.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                aria-label={`Remove ${option.label}`}
                onClick={() => pick(option)}
                className="flex h-8 items-center gap-1.5 rounded-full bg-surface-strong pr-2.5 pl-3.5 text-caption hover:bg-hairline"
              >
                {option.label}
                <X className="size-4 text-muted" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </ShowIf>
    </div>
  );
}

type TOptionProps = {
  id: string;
  option: TComboboxOption;
  isActive: boolean;
  isSelected: boolean;
  onHover: () => void;
  onPick: () => void;
};

function Option(props: TOptionProps) {
  const { id, option, isActive, isSelected, onHover, onPick } = props;
  return (
    <li
      id={id}
      role="option"
      aria-selected={isSelected}
      onMouseMove={onHover}
      // Keeps the focus, and the keyboard, in the field.
      onMouseDown={(event) => event.preventDefault()}
      onClick={onPick}
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2 text-body-sm",
        isActive && "bg-surface-soft",
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={cn("truncate", isSelected && "font-semibold")}>{option.label}</span>
        <ShowIf condition={option.detail !== undefined}>
          <span className="truncate text-caption font-normal text-muted">{option.detail}</span>
        </ShowIf>
      </span>
      <ShowIf condition={isSelected}>
        <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
      </ShowIf>
    </li>
  );
}
