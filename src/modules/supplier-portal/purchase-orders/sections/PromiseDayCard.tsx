import { cn } from "@/lib/cn";

type TPromiseDayCardProps = {
  // The weekday, or "Another day".
  label: string;
  day: string;
  note: string;
  isChosen: boolean;
  onChoose: () => void;
};

// One day to promise, as a native radio drawn as a card: the circle on top so the day keeps the
// full width of a narrow card (18.4).
export function PromiseDayCard(props: TPromiseDayCardProps) {
  const { label, day, note, isChosen, onChoose } = props;

  return (
    <label
      className={cn(
        "flex min-w-0 cursor-pointer flex-col gap-2 rounded-md p-4 has-focus-visible:ring-2 has-focus-visible:ring-primary/30",
        isChosen ? "bg-primary-soft" : "bg-surface-soft hover:bg-surface-strong",
      )}
    >
      <input
        type="radio"
        name="promised-day"
        checked={isChosen}
        onChange={onChoose}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "flex size-5.5 items-center justify-center rounded-full border",
          isChosen ? "border-primary bg-primary" : "border-hairline bg-canvas",
        )}
      >
        <span className="size-2 rounded-full bg-canvas" />
      </span>
      <span className="flex flex-col">
        <span className="text-body-sm text-muted">{label}</span>
        <span className="text-title-sm font-semibold">{day}</span>
        <span className="text-body-sm text-muted">{note}</span>
      </span>
    </label>
  );
}
