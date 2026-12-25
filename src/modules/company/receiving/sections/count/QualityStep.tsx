import { Plus, X } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { FormError, TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import { getArrived, getDamaged, isExpiredBatch, MAX_SQUARES } from "../../receiving-calc";
import type { TCountPart, TReceivingLine } from "../../receiving.types";
import { ProductMark } from "../ProductMark";
import { FlowSteps } from "./FlowSteps";

type TQualityStepProps = {
  line: TReceivingLine;
  part: TCountPart;
  today: string;
  damageNote: string;
  message: string;
  nextLabel: string;
  isSaving: boolean;
  isOffline: boolean;
  onChange: (patch: Partial<TCountPart>) => void;
  onNoteChange: (note: string) => void;
  onAddBatch: (controls: ReturnType<typeof useMultipageModalSelector>) => void;
  onNext: (controls: ReturnType<typeof useMultipageModalSelector>) => void;
};

export function QualityStep(props: TQualityStepProps) {
  const { line, part, today, damageNote, message, nextLabel } = props;
  const { isSaving, isOffline, onChange, onNoteChange, onAddBatch, onNext } = props;
  const controls = useMultipageModalSelector();
  const arrived = getArrived(part, line);
  const damaged = getDamaged(part, line, today);
  const good = arrived - damaged;
  const isExpired = isExpiredBatch(part, line, today);

  return (
    <>
      <MultipageModal.Body>
        <FlowSteps current={2} />
        <ShowIf condition={isExpired}>
          <p role="alert" className="rounded-sm bg-error-soft px-4 py-3 text-body-sm">
            This batch has expired. All of it goes to quarantine.
          </p>
        </ShowIf>
        <div className="grid gap-5 md:grid-cols-5">
          <div className="flex h-fit flex-col gap-4 md:order-2 md:col-span-2">
            <div className="flex items-center gap-3">
              <ProductMark name={line.product.name} />
              <div className="flex min-w-0 flex-col">
                <p className="text-title-md break-words">{line.product.name}</p>
                <ShowIf condition={part.batch !== ""}>
                  <p className="text-body-sm text-muted">Batch {part.batch}</p>
                </ShowIf>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              <div className="flex flex-col-reverse rounded-md bg-warning-soft px-4 py-3">
                <dt className="text-body-sm">good</dt>
                <dd className="text-display-xl tabular-nums">{formatCount(good)}</dd>
              </div>
              <div className="flex flex-col-reverse rounded-md bg-error-soft px-4 py-3 text-error-strong">
                <dt className="text-body-sm">damaged</dt>
                <dd className="text-display-xl tabular-nums">{formatCount(damaged)}</dd>
              </div>
            </dl>
            <ShowIf condition={!isExpired}>
              <div className="grid grid-cols-2 gap-3">
                <BaseButton
                  variant="secondary"
                  onClick={() => onChange({ marks: [], damagedTyped: "" })}
                >
                  All are good
                </BaseButton>
                <BaseButton
                  variant="secondary"
                  onClick={() => {
                    onChange({ marks: [], damagedTyped: "" });
                    onNoteChange("");
                  }}
                >
                  Clear
                </BaseButton>
              </div>
            </ShowIf>
            <ShowIf condition={damaged > 0}>
              <TextField
                label="What is wrong?"
                isOptional
                value={damageNote}
                maxLength={1000}
                placeholder="Crushed cartons"
                onChange={onNoteChange}
              />
            </ShowIf>
          </div>

          <div className="flex min-w-0 flex-col gap-3 md:order-1 md:col-span-3">
            {arrived > MAX_SQUARES ? (
              <TextField
                label="How many pieces are damaged?"
                inputMode="numeric"
                unitAfter="pieces"
                disabled={isExpired}
                value={isExpired ? String(arrived) : part.damagedTyped}
                hint={`Of ${formatCount(arrived)} pieces that came`}
                onChange={(value) => onChange({ damagedTyped: value.replace(/\D/g, "") })}
              />
            ) : (
              <>
                <p className="text-body-sm text-muted">
                  Every square is one piece. Tap the damaged ones.
                </p>
                <PieceGrid
                  name={line.product.name}
                  count={arrived}
                  marks={part.marks}
                  areAllDamaged={isExpired}
                  onChange={(marks) => onChange({ marks })}
                />
              </>
            )}
          </div>
        </div>

        <ShowIf condition={line.product.tracksBatch}>
          <BaseButton
            variant="ghost"
            size="sm"
            className="w-fit"
            onClick={() => onAddBatch(controls)}
          >
            <Plus aria-hidden="true" />
            Another batch of this product
          </BaseButton>
        </ShowIf>
        <FormError message={message} />
        <ShowIf condition={isOffline}>
          <p role="status" className="text-body-sm text-warning">
            You are offline. It will be saved when you are online.
          </p>
        </ShowIf>
        <p className="text-body-md" aria-live="polite">
          <strong>{formatCount(good)} good</strong> and{" "}
          <strong className="text-error-strong">{formatCount(damaged)} damaged</strong>
        </p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton
          variant="secondary"
          onClick={() => controls.goTo(`count-${part.key}`)}
          disabled={isSaving}
        >
          Back to count
        </BaseButton>
        <BaseButton isLoading={isSaving} onClick={() => onNext(controls)}>
          {nextLabel}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}

type TPieceGridProps = {
  name: string;
  count: number;
  marks: number[];
  areAllDamaged: boolean;
  onChange: (marks: number[]) => void;
};

function PieceGrid(props: TPieceGridProps) {
  const { name, count, marks, areAllDamaged, onChange } = props;
  const tone = toneOf(name);
  const kind = packKindOf(name);
  const marked = new Set(marks);

  const toggle = (position: number) => {
    onChange(
      marked.has(position) ? marks.filter((mark) => mark !== position) : [...marks, position],
    );
  };

  return (
    <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-10 md:grid-cols-8">
      {Array.from({ length: count }, (_, position) => {
        const isDamaged = areAllDamaged || marked.has(position);
        return (
          <button
            key={position}
            type="button"
            aria-pressed={isDamaged}
            aria-label={`Piece ${position + 1} damaged`}
            disabled={areAllDamaged}
            onClick={() => toggle(position)}
            className={cn(
              "flex aspect-square cursor-pointer items-center justify-center rounded-sm transition-colors disabled:cursor-not-allowed",
              isDamaged ? "bg-error-strong text-canvas" : tone.ground,
            )}
          >
            {isDamaged ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <PackArt kind={kind} className={cn("size-3/4", tone.art)} />
            )}
          </button>
        );
      })}
    </div>
  );
}
