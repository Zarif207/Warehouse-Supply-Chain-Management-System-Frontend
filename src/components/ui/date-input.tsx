"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import { CalendarDays, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { fieldStyles } from "@/components/ui/field-styles";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// Rendered by `<Input type="date">`, so callers keep the native API: the value is "2026-12-25" and
// `onChange` gets a normal input event. The text and the calendar look the same in every browser.
export function DateInput(props: ComponentProps<"input">) {
  const {
    className,
    value,
    min,
    max,
    onChange,
    id,
    name,
    disabled,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
  } = props;
  const inputRef = useRef<HTMLInputElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selected = String(value ?? "");

  const pick = (next: string) => {
    const input = inputRef.current;
    if (!input) return;
    // React only sees a change made through the native setter.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, next);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    setOpen(false);
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        name={name}
        value={selected}
        onChange={onChange}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
      />
      {/* `modal` lets the calendar take the focus when it opens inside a dialog. */}
      <PopoverPrimitive.Root open={open} onOpenChange={setOpen} modal>
        <PopoverPrimitive.Trigger
          type="button"
          id={id}
          disabled={disabled}
          aria-label={
            ariaLabel && `${ariaLabel}, ${selected ? formatDate(selected) : "no date chosen"}`
          }
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          className={cn(
            fieldStyles,
            "flex h-field cursor-pointer items-center justify-between gap-2 text-left whitespace-nowrap",
            className,
          )}
        >
          <span className={selected ? undefined : "text-muted"}>
            {selected ? formatDate(selected) : "Choose a date"}
          </span>
          <CalendarDays className="size-5 shrink-0 text-muted" aria-hidden="true" />
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={4}
            collisionPadding={8}
            ref={calendarRef}
            // Start on the chosen day, not on the first button.
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              calendarRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
            }}
            className="z-50 rounded-md border border-hairline bg-canvas p-3 text-ink shadow-float"
          >
            <Calendar
              selected={selected}
              min={min === undefined ? undefined : String(min)}
              max={max === undefined ? undefined : String(max)}
              onPick={pick}
            />
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    </div>
  );
}

type TCalendarProps = {
  selected: string;
  min?: string;
  max?: string;
  onPick: (date: string) => void;
};

// ISO dates compare correctly as plain text, so no time zone can shift a day.
function Calendar(props: TCalendarProps) {
  const { selected, min, max, onPick } = props;
  const [today] = useState(getToday);
  const [active, setActive] = useState(() => clamp(selected || today, min, max));
  const [moveFocus, setMoveFocus] = useState(false);
  const activeRef = useRef<HTMLButtonElement>(null);
  const month = active.slice(0, 7);

  useEffect(() => {
    if (moveFocus) activeRef.current?.focus();
  }, [active, moveFocus]);

  // The month buttons keep the focus, the arrow keys move it to the new day.
  const goTo = (date: string, focusDay: boolean) => {
    setMoveFocus(focusDay);
    setActive(clamp(date, min, max));
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    const targets: Record<string, string> = {
      ArrowLeft: addDays(active, -1),
      ArrowRight: addDays(active, 1),
      ArrowUp: addDays(active, -7),
      ArrowDown: addDays(active, 7),
      PageUp: addMonths(active, -1),
      PageDown: addMonths(active, 1),
    };
    const target = targets[event.key];
    if (!target) return;
    event.preventDefault();
    goTo(target, true);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex">
          <MonthButton label="Previous year" onClick={() => goTo(addMonths(active, -12), false)}>
            <ChevronsLeft aria-hidden="true" />
          </MonthButton>
          <MonthButton label="Previous month" onClick={() => goTo(addMonths(active, -1), false)}>
            <ChevronLeft aria-hidden="true" />
          </MonthButton>
        </div>
        <p className="text-title-sm" aria-live="polite">
          {monthFormat.format(toDate(`${month}-01`))}
        </p>
        <div className="flex">
          <MonthButton label="Next month" onClick={() => goTo(addMonths(active, 1), false)}>
            <ChevronRight aria-hidden="true" />
          </MonthButton>
          <MonthButton label="Next year" onClick={() => goTo(addMonths(active, 12), false)}>
            <ChevronsRight aria-hidden="true" />
          </MonthButton>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center" onKeyDown={handleKeyDown}>
        {WEEK_DAYS.map((day) => (
          <span key={day} className="py-1 text-caption-sm text-muted">
            {day}
          </span>
        ))}
        {getMonthCells(month).map((date, index) =>
          date === null ? (
            <span key={`blank-${index}`} />
          ) : (
            <button
              key={date}
              ref={date === active ? activeRef : undefined}
              type="button"
              tabIndex={date === active ? 0 : -1}
              disabled={isOutside(date, min, max)}
              aria-label={formatDate(date)}
              aria-pressed={date === selected}
              aria-current={date === today ? "date" : undefined}
              onClick={() => onPick(date)}
              className={cn(
                "size-10 rounded-full text-body-sm hover:bg-surface-strong disabled:cursor-not-allowed disabled:text-muted-soft disabled:hover:bg-transparent",
                date === today && "border border-border-strong",
                date === selected && "bg-ink text-canvas hover:bg-ink",
              )}
            >
              {Number(date.slice(8))}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

function MonthButton(props: ComponentProps<"button"> & { label: string }) {
  const { label, ...rest } = props;
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-10 items-center justify-center rounded-full hover:bg-surface-strong [&_svg]:size-5"
      {...rest}
    />
  );
}

function toDate(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

function toIso(date: Date) {
  return date.toISOString().slice(0, 10);
}

// Warehouses are in Bangladesh, so "today" is the Dhaka date.
function getToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
}

function addDays(date: string, days: number) {
  const next = toDate(date);
  next.setUTCDate(next.getUTCDate() + days);
  return toIso(next);
}

// 31 January plus one month is the last day of February, not a day in March.
function addMonths(date: string, months: number) {
  const next = toDate(`${date.slice(0, 7)}-01`);
  next.setUTCMonth(next.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(next.getUTCFullYear(), next.getUTCMonth() + 1, 0));
  next.setUTCDate(Math.min(Number(date.slice(8)), lastDay.getUTCDate()));
  return toIso(next);
}

function isOutside(date: string, min?: string, max?: string) {
  return (min !== undefined && date < min) || (max !== undefined && date > max);
}

function clamp(date: string, min?: string, max?: string) {
  if (min && date < min) return min;
  if (max && date > max) return max;
  return date;
}

// The days of a month, with empty cells before the first so each day sits under its week day.
function getMonthCells(month: string): (string | null)[] {
  const first = toDate(`${month}-01`);
  const count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const blanks = Array.from({ length: first.getUTCDay() }, () => null);
  const days = Array.from(
    { length: count },
    (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`,
  );
  return [...blanks, ...days];
}
