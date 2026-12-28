import { cn } from "@/lib/cn";

export type TChip = {
  value: string;
  label: string;
  count?: number;
};

type TFilterChipsProps = {
  chips: TChip[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  // In a narrow column the chips go onto a second line instead of being cut off.
  isWrapping?: boolean;
};

// One choice at a time. The chosen chip is softly tinted; they scroll sideways on a phone.
export function FilterChips(props: TFilterChipsProps) {
  const { chips, value, onChange, label, isWrapping = false } = props;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "-mx-1 flex gap-2 px-1 py-1",
        isWrapping ? "flex-wrap" : "scrollbar-none overflow-x-auto",
      )}
    >
      {chips.map((chip) => {
        const isOn = chip.value === value;
        return (
          <button
            key={chip.value}
            type="button"
            aria-pressed={isOn}
            onClick={() => onChange(chip.value)}
            className={cn(
              "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-caption whitespace-nowrap transition-colors",
              isOn
                ? "border-transparent bg-primary-soft text-primary-text"
                : "border-hairline bg-canvas text-ink hover:bg-surface-soft",
            )}
          >
            {chip.label}
            {chip.count === undefined ? null : (
              <span className={cn("tabular-nums", isOn ? "text-primary-text" : "text-muted")}>
                {chip.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
