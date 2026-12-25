import { cn } from "@/lib/cn";

type TSegment<TValue extends string> = { value: TValue; label: string };

type TSegmentedControlProps<TValue extends string> = {
  options: TSegment<TValue>[];
  value: TValue | "";
  onChange: (value: TValue) => void;
  // Names the choice for screen readers.
  label: string;
  className?: string;
};

// Two or three ways to see or answer the same thing, side by side in one track (UI-16).
export function SegmentedControl<const TValue extends string>(
  props: TSegmentedControlProps<TValue>,
) {
  const { options, value, onChange, label, className } = props;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex w-fit shrink-0 rounded-full bg-surface-strong p-1", className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            "h-10 min-w-16 flex-1 cursor-pointer rounded-full px-4 text-caption font-semibold whitespace-nowrap transition-colors",
            option.value === value
              ? "bg-canvas text-ink shadow-float"
              : "text-muted hover:text-ink",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
