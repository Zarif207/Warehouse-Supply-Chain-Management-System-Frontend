import { Check, TriangleAlert } from "lucide-react";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { FormError } from "@/components/form/FormField";
import { SegmentedControl } from "@/components/SegmentedControl";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import {
  compareWithOrder,
  countWord,
  getArrived,
  toCount,
  type TProblem,
} from "../../receiving-calc";
import type { TCountPart, TReceivingLine } from "../../receiving.types";
import { ProductMark } from "../ProductMark";
import { BatchFields } from "./BatchFields";
import { FlowSteps } from "./FlowSteps";
import { NumberPad } from "./NumberPad";

type TCountStepProps = {
  line: TReceivingLine;
  part: TCountPart;
  // Arrived pieces of this product over all its batches.
  arrivedOfLine: number;
  isPartly: boolean;
  isWide: boolean;
  problem: TProblem | null;
  nextLabel: string;
  isNextBlocked: boolean;
  isSaving: boolean;
  // Why the last save failed; a count of nothing can be saved from this page.
  message: string;
  onChange: (patch: Partial<TCountPart>) => void;
  onNext: (controls: ReturnType<typeof useMultipageModalSelector>) => void;
};

export function CountStep(props: TCountStepProps) {
  const { line, part, arrivedOfLine, isPartly, isWide, problem } = props;
  const { nextLabel, isNextBlocked, isSaving, message, onChange, onNext } = props;
  const controls = useMultipageModalSelector();
  const arrived = getArrived(part, line);
  const { cartonSize } = line.product;
  const unit = cartonSize > 1 ? part.unit : "pieces";
  const compared = compareWithOrder(arrivedOfLine, line, isPartly);
  const isOver = arrivedOfLine > line.quantityOutstanding;

  return (
    <>
      <MultipageModal.Body className="max-sm:gap-3 max-sm:py-3">
        <FlowSteps current={1} />
        <div className="grid gap-5 max-sm:gap-2 md:grid-cols-5">
          <div className="flex min-w-0 flex-col gap-4 max-sm:gap-2 md:col-span-3">
            <div className="flex items-center gap-4">
              <ProductMark
                name={line.product.name}
                className="size-16 max-sm:size-12"
                artClassName="size-11 max-sm:size-8"
              />
              <div className="flex min-w-0 flex-col">
                <p className="text-display-sm break-words">{line.product.name}</p>
                <p className="text-body-sm text-muted">
                  {line.product.sku}
                  {cartonSize > 1 ? `, ${cartonSize} pieces in a carton` : ""}
                </p>
              </div>
            </div>

            <div
              className="flex flex-col items-center gap-2 py-2 text-center max-sm:gap-0 max-sm:py-0"
              aria-live="polite"
            >
              <p className="text-body-md text-muted">How many pieces came?</p>
              <p className="text-8xl font-bold break-all tabular-nums max-sm:text-6xl">
                {formatCount(arrived)}
              </p>
              <ShowIf condition={toCount(part.cartons) > 0}>
                <p className="text-body-sm text-muted">
                  {countWord(toCount(part.cartons), "carton")} and{" "}
                  {countWord(toCount(part.pieces), "piece")}
                </p>
              </ShowIf>
              <ShowIf condition={arrivedOfLine > 0}>
                <p
                  className={cn(
                    "flex items-center gap-2 text-title-sm",
                    compared.isSame ? "text-success" : "text-warning",
                  )}
                >
                  {compared.isSame ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : (
                    <TriangleAlert className="size-4" aria-hidden="true" />
                  )}
                  {compared.text}
                </p>
              </ShowIf>
              <ShowIf condition={isOver}>
                <p className="text-body-sm text-warning">
                  More than is still expected: only {formatCount(line.quantityOutstanding)} good
                  pieces can be received.
                </p>
              </ShowIf>
              <ShowIf condition={problem?.field === "count"}>
                <p role="alert" className="text-body-sm text-error-strong">
                  {problem?.message}
                </p>
              </ShowIf>
            </div>

            <ShowIf condition={isWide && line.product.tracksBatch}>
              <BatchFields part={part} problem={problem} onChange={onChange} />
            </ShowIf>
          </div>

          <div className="flex h-fit flex-col gap-3 rounded-md bg-surface-strong p-3 md:col-span-2">
            <ShowIf condition={cartonSize > 1}>
              <SegmentedControl
                label="Count in"
                className="w-full"
                value={unit}
                onChange={(next) => onChange({ unit: next })}
                options={[
                  { value: "pieces", label: "Pieces" },
                  { value: "cartons", label: `Cartons of ${cartonSize}` },
                ]}
              />
            </ShowIf>
            <NumberPad value={part[unit]} onChange={(value) => onChange({ [unit]: value })} />
          </div>
        </div>
        <FormError message={message} />
        <p className="text-body-sm text-muted">Nothing is saved yet. You check the quality next.</p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={controls.close}>
          Save for later
        </BaseButton>
        <BaseButton disabled={isNextBlocked} isLoading={isSaving} onClick={() => onNext(controls)}>
          {nextLabel}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
