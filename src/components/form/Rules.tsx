import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/cn";

export type TRule = { label: string; isMet: boolean };

// Rules that tick while the person types.
export function Rules(props: { rules: TRule[] }) {
  const { rules } = props;

  return (
    <ul className="flex flex-col gap-2 rounded-md bg-surface-soft px-5 py-4" aria-live="polite">
      {rules.map((rule) => {
        const Icon = rule.isMet ? Check : Minus;
        return (
          <li
            key={rule.label}
            className={cn(
              "flex items-center gap-2.5 text-body-sm transition-colors",
              rule.isMet ? "text-success" : "text-muted",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {rule.label}
            <span className="sr-only">{rule.isMet ? ", done" : ", not yet"}</span>
          </li>
        );
      })}
    </ul>
  );
}
