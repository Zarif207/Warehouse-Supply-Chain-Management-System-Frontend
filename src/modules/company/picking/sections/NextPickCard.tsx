import { Printer } from "lucide-react";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { countOf, type TPickChoice } from "../picking-progress";
import { DayPill } from "./DayPill";
import { ProgressRing } from "./ProgressRing";

type TNextPickCardProps = {
  choice: TPickChoice;
  isStarting: boolean;
  intent: { onMouseEnter: () => void; onFocus: () => void; onTouchStart: () => void };
  onOpen: () => void;
};

export function NextPickCard(props: TNextPickCardProps) {
  const { choice, isStarting, intent, onOpen } = props;
  const { task, progress } = choice;
  const isStarted = progress.donePieces > 0;
  const isPicked = progress.products > 0 && progress.missingPieces === 0;
  const place = task.area ? ` for ${task.area}` : "";
  const rest = isPicked
    ? "everything is picked"
    : isStarted
      ? `${countOf(progress.missingPieces, "piece")} still to pick`
      : countOf(task.pieces, "piece");

  return (
    <Panel
      aria-label="Suggested order"
      className="flex flex-col-reverse overflow-hidden border-2 border-ink md:flex-row"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4 px-5 pb-6 sm:px-10 md:py-8">
        <div className="flex flex-wrap items-center gap-3">
          <DayPill date={task.requestedDeliveryDate} />
          <span className="text-body-sm text-muted">
            {progress.doneProducts} of {progress.products} products are picked
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-display-xl text-balance break-words">
            {isPicked ? "Pack" : isStarted ? "Finish" : "Pick for"} {task.shop.name}
          </h2>
          <p className="text-body-md text-muted">
            {task.soNumber}
            {place}, {rest}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <BaseButton size="lg" isLoading={isStarting} onClick={onOpen} {...intent}>
            {isPicked ? "Pack the order" : isStarted ? "Continue picking" : "Start picking"}
          </BaseButton>
          <ShowIf condition={progress.products > 0}>
            <BaseButton
              variant="secondary"
              size="lg"
              className="hidden sm:inline-flex"
              onClick={() => window.print()}
            >
              <Printer aria-hidden="true" />
              Print the list
            </BaseButton>
          </ShowIf>
        </div>
      </div>
      <div className="flex shrink-0 justify-end px-5 pt-5 md:w-1/3 md:items-center md:justify-center md:bg-primary-soft md:p-6">
        <ProgressRing
          percent={progress.percent}
          label={`${progress.percent} percent picked`}
          text={`${progress.percent}%`}
          className="size-28 md:size-52"
          textClassName="text-display-lg"
        />
      </div>
    </Panel>
  );
}
