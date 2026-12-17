import { Sparkles } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import type { TDashboardSuggestion } from "../dashboard.types";

type TSuggestionsSectionProps = {
  suggestions: TDashboardSuggestion[];
  base: string;
};

export function SuggestionsSection(props: TSuggestionsSectionProps) {
  const { suggestions, base } = props;

  return (
    <section aria-labelledby="suggestions-heading" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 id="suggestions-heading" className="flex items-center gap-2 text-title-md">
          <Sparkles className="size-5" aria-hidden="true" />
          Suggestions
        </h2>
        <p className="text-body-sm text-muted">Worked out from your sales. You decide.</p>
      </div>
      <ul className="grid gap-4 lg:grid-cols-3">
        {suggestions.map((item) => (
          <li
            key={item.id}
            className="flex h-full flex-col gap-2 rounded-md border border-hairline bg-canvas p-5"
          >
            <span className="text-caption text-primary-active">{item.label}</span>
            <p className="text-title-md">{item.title}</p>
            <p className="flex-1 text-body-sm text-muted">{item.detail}</p>
            <Button asChild variant="secondary" size="sm" className="mt-2 w-fit">
              <Link href={`${base}/${item.segment}`} prefetch={false}>
                {item.actionLabel}
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
