import { cn } from "@/lib/cn";
import { warehouseSizes, type TSizeKey } from "../warehouse-sizes";

type TSizeCardsProps = {
  value: TSizeKey;
  onChange: (value: TSizeKey) => void;
  disabled?: boolean;
};

// Four cards with a rack drawing and a radio (UI-17, UI-23).
export function SizeCards(props: TSizeCardsProps) {
  const { value, onChange, disabled = false } = props;

  return (
    <fieldset disabled={disabled} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <legend className="sr-only">Size of the warehouse</legend>
      {warehouseSizes.map((size) => {
        const isChosen = size.key === value;
        return (
          <label
            key={size.key}
            className={cn(
              "flex cursor-pointer flex-col gap-4 rounded-md border bg-canvas p-3 transition-colors has-focus-visible:outline-1 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary sm:p-5",
              isChosen ? "border-hairline bg-primary-soft" : "border-hairline hover:border-primary",
              disabled && "cursor-not-allowed opacity-60",
            )}
          >
            <span
              className={cn(
                "flex h-28 items-end justify-center gap-1 rounded-sm pb-4 sm:gap-2",
                isChosen ? "bg-picture-pink" : "bg-surface-soft",
              )}
              aria-hidden="true"
            >
              {size.drawing.map((shelves, rack) => (
                <span key={rack} className="flex flex-col gap-1">
                  {Array.from({ length: shelves }, (_, shelf) => (
                    <span
                      key={shelf}
                      className={cn(
                        "h-3.5 w-4 rounded-xs sm:w-7",
                        isChosen ? "bg-primary" : "bg-hairline",
                      )}
                    />
                  ))}
                </span>
              ))}
            </span>
            <span className="flex items-start justify-between gap-2">
              <span className="flex flex-col">
                <span className="text-title-md">{size.title}</span>
                <span className="text-body-sm text-muted">{size.line}</span>
              </span>
              <input
                type="radio"
                name="warehouse-size"
                value={size.key}
                checked={isChosen}
                onChange={() => onChange(size.key)}
                className="size-5 shrink-0 accent-primary focus-visible:outline-none"
              />
            </span>
            <span className="text-body-sm font-semibold">{size.holds}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
