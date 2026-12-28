import { ShopArt } from "@/components/art/ShopArt";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";
import { toneOf } from "@/lib/packArt";
import { countOf, type TPickChoice } from "../picking-progress";
import type { TPickLine } from "../picking.types";

type TOtherPicksProps = {
  choices: TPickChoice[];
  lines: TPickLine[];
  selectedId: string;
  onChoose: (id: string) => void;
};

export function OtherPicks(props: TOtherPicksProps) {
  const { choices, lines, selectedId, onChoose } = props;
  const pieces = choices.reduce((sum, choice) => sum + choice.task.pieces, 0);
  return (
    <Panel className="flex flex-col gap-3 p-4 lg:col-span-1">
      <div>
        <h2 className="text-title-md">What do you pick next?</h2>
        <p className="text-caption-sm text-muted">
          {countOf(choices.length, "order")}, {countOf(pieces, "piece")}
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {choices.map(({ task }) => {
          const goods = [
            ...new Set(
              lines
                .filter((line) => line.salesOrder.id === task.id)
                .map((line) => line.product.name),
            ),
          ].map((name) => ({ name, category: null }));
          return (
            <li key={task.id}>
              <button
                type="button"
                aria-pressed={selectedId === task.id}
                onClick={() => onChoose(task.id)}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-3 rounded-md p-3 text-left shadow-card",
                  selectedId === task.id ? "bg-primary-soft" : "bg-canvas hover:bg-surface-soft",
                )}
              >
                <ShopArt className="w-16" awning={toneOf(task.shop.name).art} goods={goods} />
                <div className="min-w-0">
                  <p className="font-semibold">{task.shop.name}</p>
                  <p className="text-caption-sm text-muted">
                    {[task.soNumber, task.area].filter(Boolean).join(", ")}
                  </p>
                  <p className="text-body-sm font-semibold">{countOf(task.pieces, "piece")}</p>
                  <p className="text-caption-sm text-muted">
                    {task.status === "PICKING" ? "Picking" : "Confirmed"}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-auto flex justify-between gap-2 border-t border-hairline-soft pt-3 text-body-sm">
        <span className="text-muted">All waiting</span>
        <strong>{countOf(pieces, "piece")}</strong>
      </p>
    </Panel>
  );
}
