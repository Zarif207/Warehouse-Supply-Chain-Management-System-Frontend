import { Trash2, TriangleAlert } from "lucide-react";
import { TruckMark } from "@/components/art/TruckMark";
import { PackArt } from "@/components/art/PackArt";
import { TextField } from "@/components/form/FormField";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TBasketLine, TReadLine } from "../basket";

export type TLineErrors = { quantity: string; price: string };

type TOrderBasketProps = {
  lines: TReadLine[];
  errors: TLineErrors[];
  pieces: number;
  total: string;
  notes: string;
  needsOwner: boolean;
  // The manager's own limit, when that is why the owner has to approve.
  limit: string | null;
  onNotes: (notes: string) => void;
  onLine: (productId: string, next: Partial<TBasketLine>) => void;
  onRemove: (productId: string) => void;
};

// "Your order": beside the products on a wide screen, in a drawer on a phone.
export function OrderBasket(props: TOrderBasketProps) {
  const { lines, errors, pieces, total, notes, needsOwner, limit, onNotes } = props;
  const { onLine, onRemove } = props;

  return (
    <div className="flex flex-col">
      <header className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-2 p-5">
          <div>
            <h2 className="text-title-md">Your order</h2>
            <p className="text-3xl font-semibold tabular-nums" aria-live="polite">
              {formatMoney(total)}
            </p>
            <p className="text-body-sm">
              {lines.length === 1 ? "1 product" : `${lines.length} products`}, {formatCount(pieces)}{" "}
              pieces
            </p>
          </div>
          <TruckMark
            first="fill-canvas"
            second="fill-ink"
            wheel="stroke-ink"
            className="w-24 shrink-0"
          />
        </div>
        <div className="road h-4" />
      </header>
      <SmoothResizeWrapper>
        <NoResultFoundWrapper
          data={lines}
          fallback={
            <p className="px-5 py-8 text-center text-body-sm text-muted">
              Add a product and it shows here.
            </p>
          }
        >
          <ul className="divide-y divide-hairline-soft">
            {lines.map((line, index) => (
              <BasketLine
                key={line.productId}
                line={line}
                error={errors[index]}
                onLine={onLine}
                onRemove={onRemove}
              />
            ))}
          </ul>
        </NoResultFoundWrapper>
      </SmoothResizeWrapper>
      <div className="flex flex-col gap-4 border-t border-hairline-soft px-5 py-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="order-note" className="font-semibold text-ink">
            Note to the supplier <span className="font-normal text-muted">(optional)</span>
          </Label>
          <Textarea
            placeholder="Deliver before noon, at gate 2"
            id="order-note"
            value={notes}
            maxLength={2000}
            rows={2}
            onChange={(event) => onNotes(event.target.value)}
            className="min-h-20"
          />
        </div>
        <ShowIf condition={needsOwner}>
          <p className="flex gap-3 rounded-sm bg-warning-soft px-4 py-3 text-body-sm text-warning">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              <strong>The owner has to approve this.</strong>
              {limit ? ` It is above your limit of ${formatMoney(limit)}.` : null}
            </span>
          </p>
        </ShowIf>
      </div>
    </div>
  );
}

function BasketLine(props: {
  line: TReadLine;
  error: TLineErrors;
  onLine: TOrderBasketProps["onLine"];
  onRemove: TOrderBasketProps["onRemove"];
}) {
  const { line, error, onLine, onRemove } = props;
  const { productId, name, isCartons } = line;
  const tone = toneOf(name);

  return (
    <li className="flex flex-col gap-3 px-5 py-4">
      <div className="flex items-center gap-3">
        <span className={cn("flex size-11 shrink-0 rounded-sm", tone.ground)}>
          <PackArt kind={packKindOf(name)} className={cn("m-auto size-7", tone.art)} />
        </span>
        <span className="min-w-0 flex-1 text-title-sm font-semibold break-words">{name}</span>
        <span className="text-title-sm tabular-nums">{formatMoney(line.total)}</span>
        <button
          type="button"
          aria-label={`Remove ${name}`}
          onClick={() => onRemove(productId)}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface-strong hover:text-ink"
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <TextField
          placeholder="0"
          label={isCartons ? "Cartons" : "Pieces"}
          inputMode="numeric"
          value={line.quantity}
          error={error.quantity}
          onChange={(value) =>
            onLine(productId, { quantity: value.replace(/\D/g, "").slice(0, 7) })
          }
        />
        <TextField
          placeholder="0"
          label="Price each"
          unit="BDT"
          inputMode="decimal"
          value={line.price}
          error={error.price}
          onChange={(value) => onLine(productId, { price: value })}
        />
      </div>
    </li>
  );
}
