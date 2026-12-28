import { Check, Plus, TriangleAlert, X } from "lucide-react";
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
import { QualityBanner } from "./QualityBanner";

const BOX_SIZE = 10;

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
  // Too many to tap one by one: the number is typed.
  const isTyped = arrived > MAX_SQUARES;

  return (
    <>
      <QualityBanner name={line.product.name} arrived={arrived} damaged={damaged} />

      <MultipageModal.Body className="gap-3 py-4">
        <ShowIf condition={isExpired}>
          <p role="alert" className="rounded-sm bg-error-soft px-4 py-3 text-body-sm">
            This batch has expired. All of it goes to quarantine.
          </p>
        </ShowIf>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <ProductMark name={line.product.name} className="size-11" artClassName="size-7" />
            <div className="min-w-0">
              <h3 className="text-title-sm break-words">{line.product.name}</h3>
              <ShowIf condition={part.batch !== ""}>
                <p className="text-caption-sm text-muted">Batch {part.batch}</p>
              </ShowIf>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ShowIf condition={!isTyped}>
              <p className="text-body-sm text-muted">
                Every square is one piece. Tap the damaged ones.
              </p>
            </ShowIf>
            <ShowIf condition={!isExpired}>
              <div className="flex gap-2">
                <BaseButton
                  variant="secondary"
                  size="sm"
                  onClick={() => onChange({ marks: [], damagedTyped: "" })}
                >
                  All are good
                </BaseButton>
                <BaseButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    onChange({ marks: [], damagedTyped: "" });
                    onNoteChange("");
                  }}
                >
                  Clear
                </BaseButton>
              </div>
            </ShowIf>
          </div>
        </div>

        {isTyped ? (
          <TextField
            placeholder="0"
            label="How many pieces are damaged?"
            className="sm:max-w-sm"
            inputMode="numeric"
            unitAfter="pieces"
            disabled={isExpired}
            value={isExpired ? String(arrived) : part.damagedTyped}
            hint={`Of ${formatCount(arrived)} pieces that came`}
            onChange={(value) => onChange({ damagedTyped: value.replace(/\D/g, "") })}
          />
        ) : (
          <PieceBoxes
            name={line.product.name}
            count={arrived}
            marks={part.marks}
            areAllDamaged={isExpired}
            onChange={(marks) => onChange({ marks })}
          />
        )}

        <div className="grid items-end gap-3 border-t border-hairline-soft pt-3 sm:grid-cols-2">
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
          <div
            aria-live="polite"
            className={cn(
              "flex flex-col gap-2 text-caption-sm sm:items-end",
              damaged === 0 && "sm:col-start-2",
            )}
          >
            <p
              className={cn(
                "flex items-center gap-2",
                damaged > 0 ? "text-warning" : "text-success",
              )}
            >
              {damaged > 0 ? (
                <TriangleAlert className="size-4" aria-hidden="true" />
              ) : (
                <Check className="size-4" aria-hidden="true" />
              )}
              {formatCount(good)} good and {formatCount(damaged)} damaged
            </p>
            <ShowIf condition={damaged > 0}>
              <p className="text-muted">Damaged pieces go to quarantine.</p>
            </ShowIf>
          </div>
          <ShowIf condition={line.product.tracksBatch}>
            <BaseButton
              variant="ghost"
              size="sm"
              className={cn("w-fit", damaged === 0 && "sm:col-start-1 sm:row-start-1")}
              onClick={() => onAddBatch(controls)}
            >
              <Plus aria-hidden="true" />
              Another batch of this product
            </BaseButton>
          </ShowIf>
        </div>

        <FormError message={message} />
        <ShowIf condition={isOffline}>
          <p role="status" className="text-body-sm text-warning">
            You are offline. It will be saved when you are online.
          </p>
        </ShowIf>
      </MultipageModal.Body>
      <MultipageModal.Footer className="py-4 sm:justify-end sm:*:flex-none">
        <BaseButton variant="secondary" onClick={() => controls.goTo("count")} disabled={isSaving}>
          Back to count
        </BaseButton>
        <BaseButton isLoading={isSaving} onClick={() => onNext(controls)}>
          {nextLabel}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}

type TPieceBoxesProps = {
  name: string;
  count: number;
  marks: number[];
  areAllDamaged: boolean;
  onChange: (marks: number[]) => void;
};

// Every piece as a square, in boxes of ten so the damaged one is easy to find again.
function PieceBoxes(props: TPieceBoxesProps) {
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
    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: Math.ceil(count / BOX_SIZE) }, (_, box) => {
        const from = box * BOX_SIZE;
        const positions = Array.from(
          { length: Math.min(BOX_SIZE, count - from) },
          (_, index) => from + index,
        );
        const damaged = areAllDamaged
          ? positions.length
          : positions.filter((position) => marked.has(position)).length;

        return (
          <div
            key={box}
            className={cn(
              "flex flex-col gap-2 rounded-md px-3 py-2.5 shadow-card",
              damaged > 0 && "bg-primary-soft",
            )}
          >
            <p className="flex items-center justify-between gap-2 text-caption-sm">
              <span className="text-muted tabular-nums">
                {positions.length > 1 ? `${from + 1} to ${from + positions.length}` : from + 1}
              </span>
              {damaged > 0 ? (
                <strong className="text-primary-text">{damaged} damaged</strong>
              ) : (
                <Check className="size-3.5 text-success" aria-label="None damaged" />
              )}
            </p>
            <div className="grid grid-cols-5 gap-1">
              {positions.map((position) => {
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
                      <X className="size-3/5" aria-hidden="true" />
                    ) : (
                      <PackArt kind={kind} className={cn("size-3/4", tone.art)} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
