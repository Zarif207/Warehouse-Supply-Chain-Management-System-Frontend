"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { useId, type ComponentProps, type ReactNode } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";

export const Tabs = TabsPrimitive.Root;
export const TabsContent = TabsPrimitive.Content;

// Tabs change the content below them. They scroll sideways on a phone instead of wrapping.
export function TabsList(props: ComponentProps<typeof TabsPrimitive.List>) {
  const { className, ...rest } = props;
  return (
    <TabsPrimitive.List
      className={cn("flex gap-6 overflow-x-auto border-b border-hairline-soft", className)}
      {...rest}
    />
  );
}

export function TabsTrigger(props: { value: string; count?: number; children: ReactNode }) {
  const { value, count, children } = props;
  return (
    <TabsPrimitive.Trigger
      value={value}
      className="flex h-11 shrink-0 items-center gap-1.5 border-b-2 border-transparent text-title-sm text-muted -outline-offset-2 hover:text-ink data-[state=active]:border-primary data-[state=active]:font-semibold data-[state=active]:text-ink"
    >
      {children}
      <ShowIf condition={count !== undefined}>
        <span className="font-normal text-muted tabular-nums">{count}</span>
      </ShowIf>
    </TabsPrimitive.Trigger>
  );
}

type TSegmentedControlProps<TValue extends string> = {
  label: string;
  options: { value: TValue; label: string }[];
  value: TValue;
  onChange: (value: TValue) => void;
};

// Two to four ways to look at the same data. Real radio buttons, so the arrow keys work.
export function SegmentedControl<TValue extends string>(props: TSegmentedControlProps<TValue>) {
  const { label, options, value, onChange } = props;
  const name = useId();
  return (
    <fieldset className="flex w-fit max-w-full rounded-full bg-surface-strong p-1">
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex h-10 cursor-pointer items-center rounded-full px-4 text-caption whitespace-nowrap text-muted transition-colors hover:text-ink has-checked:bg-canvas has-checked:font-semibold has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-ink"
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
