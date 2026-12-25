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
};

// One choice at a time. The chosen chip is black; they scroll sideways on a phone.
export function FilterChips(props: TFilterChipsProps) {
  const { chips, value, onChange, label } = props;

  return (
    <div role="group" aria-label={label} className="-mx-1 scrollbar-none flex gap-2 overflow-x-auto px-1 py-1">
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
                ? "border-ink bg-ink text-canvas"
                : "border-hairline bg-canvas text-ink hover:border-ink",
            )}
          >
            {chip.label}
            {chip.count === undefined ? null : (
              <span className={cn("tabular-nums", isOn ? "text-canvas" : "text-muted")}>
                {chip.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
