import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";

type TChoiceCardProps = {
  // "radio" for one of several, "checkbox" for any number.
  type: "radio" | "checkbox";
  name: string;
  isChosen: boolean;
  onChoose: (isChosen: boolean) => void;
  title: string;
  description?: string;
  // Something at the right, such as a warehouse code.
  end?: ReactNode;
};

// A native radio or checkbox drawn as a card, so keys and screen readers work as usual (UI-17).
export function ChoiceCard(props: TChoiceCardProps) {
  const { type, name, isChosen, onChoose, title, description, end } = props;

  return (
    <label
      className={cn(
        "flex cursor-pointer gap-3 rounded-md border p-4 has-focus-visible:ring-2 has-focus-visible:ring-primary/30",
        description ? "items-start" : "items-center",
        isChosen
          ? "border-transparent bg-primary-soft"
          : "border-transparent bg-surface-soft hover:bg-surface-strong",
      )}
    >
      <input
        type={type}
        name={name}
        checked={isChosen}
        onChange={(event) => onChoose(event.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "flex size-5.5 shrink-0 items-center justify-center border",
          type === "radio" ? "rounded-full" : "rounded-xs",
          isChosen ? "border-primary bg-primary text-on-primary" : "border-hairline bg-canvas",
        )}
      >
        <ShowIf condition={isChosen}>
          {type === "radio" ? (
            <span className="size-2 rounded-full bg-canvas" />
          ) : (
            <Check className="size-3.5" />
          )}
        </ShowIf>
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-title-sm font-semibold break-words">{title}</span>
        {description ? <span className="text-body-sm text-muted">{description}</span> : null}
      </span>
      {end}
    </label>
  );
}
