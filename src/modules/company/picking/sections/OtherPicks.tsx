import { ChevronRight, LoaderCircle } from "lucide-react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { countOf, type TPickChoice } from "../picking-progress";
import type { useOpenPick } from "./useOpenPick";
import { ProgressRing } from "./ProgressRing";

type TOtherPicksProps = { choices: TPickChoice[]; opener: ReturnType<typeof useOpenPick> };

// On a phone the cards read as one list of rows.
export function OtherPicks(props: TOtherPicksProps) {
  const { choices, opener } = props;

  return (
    <section className="flex flex-col gap-3">
      <h2 className="rounded-md border border-hairline bg-canvas px-4 py-3 text-title-md font-semibold sm:px-6">
        Or choose another one
      </h2>
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {choices.map(({ task, progress }) => (
          <li key={task.id} className="min-w-0">
            <button
              type="button"
              onClick={() => opener.open(task)}
              {...opener.intent(task)}
              className="flex w-full cursor-pointer items-center gap-4 rounded-md border border-hairline bg-canvas p-4 text-left transition-colors hover:border-ink"
            >
              <ProgressRing
                percent={progress.percent}
                label={`${progress.percent} percent picked`}
                text={progress.donePieces > 0 ? String(progress.percent) : undefined}
                textClassName="text-display-sm"
              />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-title-sm font-semibold">{task.shop.name}</span>
                <span className="truncate text-body-sm text-muted">
                  {task.soNumber}, {countOf(task.pieces, "piece")}
                </span>
              </span>
              <ShowIf condition={opener.startingId === task.id}>
                <LoaderCircle className="size-5 shrink-0 animate-spin" aria-hidden="true" />
              </ShowIf>
              <ShowIf condition={opener.startingId !== task.id}>
                <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
              </ShowIf>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
