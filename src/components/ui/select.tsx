"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import {
  Children,
  isValidElement,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { fieldStyles } from "@/components/ui/field-styles";

type TOption = { value: string; label: ReactNode; disabled?: boolean };

// Used exactly like a native <select>: `<option>` children and `onChange={(event) => ...}`. The
// list itself is drawn by us, so it looks the same in every browser and matches the design system.
// A hidden native select stays the source of the change event and of the value in a submitted form.
export function Select(props: ComponentProps<"select">) {
  const {
    className,
    children,
    value,
    defaultValue,
    onChange,
    name,
    disabled,
    required,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
  } = props;
  const nativeRef = useRef<HTMLSelectElement>(null);
  const options = readOptions(children);
  const [ownValue, setOwnValue] = useState(String(defaultValue ?? options[0]?.value ?? ""));
  const current = value === undefined ? ownValue : String(value);
  // Like a native select, an unknown value shows the first option.
  const selected = options.find((option) => option.value === current) ?? options[0];

  const handleValueChange = (key: string) => {
    const native = nativeRef.current;
    if (!native) return;
    native.value = fromKey(key);
    native.dispatchEvent(new Event("change", { bubbles: true }));
  };

  return (
    <div className="relative">
      <select
        ref={nativeRef}
        name={name}
        value={selected?.value ?? ""}
        disabled={disabled}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        onChange={(event) => {
          setOwnValue(event.target.value);
          onChange?.(event);
        }}
      >
        {children}
      </select>
      <SelectPrimitive.Root
        value={selected ? toKey(selected.value) : undefined}
        onValueChange={handleValueChange}
        disabled={disabled}
      >
        <SelectPrimitive.Trigger
          id={id}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          className={cn(
            fieldStyles,
            "flex h-field cursor-pointer items-center justify-between gap-2 text-left",
            className,
          )}
        >
          <span className="truncate">
            <SelectPrimitive.Value>{selected?.label}</SelectPrimitive.Value>
          </span>
          <ChevronDown className="size-5 shrink-0 text-muted" aria-hidden="true" />
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            className="z-50 max-h-80 w-max max-w-[90vw] min-w-(--radix-select-trigger-width) overflow-hidden rounded-md border border-hairline bg-canvas text-ink shadow-float"
          >
            <SelectPrimitive.Viewport className="p-2">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={toKey(option.value)}
                  disabled={option.disabled}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-sm px-3 py-2 text-body-sm outline-none data-disabled:cursor-not-allowed data-disabled:text-muted-soft data-highlighted:bg-surface-soft data-[state=checked]:font-medium"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <Check className="size-4 shrink-0" aria-hidden="true" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  );
}

// Radix reserves the empty string, but "" is a normal value here ("Choose a product").
function toKey(value: string) {
  return `option:${value}`;
}

function fromKey(key: string) {
  return key.slice("option:".length);
}

function readOptions(children: ReactNode): TOption[] {
  return Children.toArray(children).flatMap((child): TOption[] => {
    if (!isValidElement<ComponentProps<"option">>(child)) return [];
    if (child.type !== "option") return readOptions(child.props.children);
    const { value, children: label, disabled } = child.props;
    return [{ value: String(value ?? label), label, disabled }];
  });
}
