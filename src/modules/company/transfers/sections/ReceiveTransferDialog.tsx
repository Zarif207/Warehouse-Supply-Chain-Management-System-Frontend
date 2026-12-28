import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { ProductTile } from "@/components/art/ProductTile";
import { TruckMark } from "@/components/art/TruckMark";
import { useReceiveTransfer } from "../services/transfers.service.hooks";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { checkReceiveDraft, emptyReceiveDraft, getMissing, toCount } from "../transfers-calc";
import type { TReceiveDraft, TReceiveInput, TTransfer } from "../transfers.types";

export function ReceiveTransferDialog({
  transfer,
  onClose,
}: {
  transfer: TTransfer;
  onClose: () => void;
}) {
  return (
    <MultipageModal open onOpenChange={(next) => !next && onClose()} initialPageId="receive">
      <MultipageModal.Page
        id="receive"
        size="lg"
        title={`Receive ${transfer.transferNumber}`}
        description={`Count the goods at ${transfer.toWarehouse.name}`}
      >
        <ReceiveContainer transfer={transfer} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function ReceiveContainer({ transfer }: { transfer: TTransfer }) {
  const mutation = useReceiveTransfer(transfer.id);
  const { goTo, requestClose } = useMultipageModalSelector();
  const [error, setError] = useState("");
  return (
    <ReceiveForm
      transfer={transfer}
      saving={mutation.isPending}
      serverError={error}
      onCancel={requestClose}
      onSave={(_, input) =>
        mutation.mutate(input, {
          onSuccess: () => {
            const good = input.lines.reduce((n, l) => n + l.quantityGood, 0);
            const damaged = input.lines.reduce((n, l) => n + l.quantityDamaged, 0);
            const missing = transfer.items.reduce((n, l) => n + l.quantitySent, 0) - good - damaged;
            goTo(MODAL_KEYS.success, {
              title: `${transfer.transferNumber} has arrived`,
              message:
                damaged || missing
                  ? "Received with a difference."
                  : "Everything arrived, no difference to report.",
              artwork: (
                <div className="w-full rounded-md p-4 text-left shadow-card">
                  {[
                    [`Added to ${transfer.toWarehouse.name}`, good],
                    ["Damaged, to quarantine", damaged],
                    ["Missing", missing],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-3 border-b border-hairline-soft py-3"
                    >
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
              ),
            });
          },
          onError: (e) => setError(e.message),
        })
      }
    />
  );
}
type TReceiveFormProps = {
  transfer: TTransfer;
  saving: boolean;
  serverError: string;
  onSave: (transfer: TTransfer, input: TReceiveInput) => void;
  onCancel: () => void;
};

function ReceiveForm(props: TReceiveFormProps) {
  const { transfer, saving, serverError, onSave, onCancel } = props;
  const [drafts, setDrafts] = useState<Record<string, TReceiveDraft>>(() =>
    Object.fromEntries(transfer.items.map((item) => [item.id, emptyReceiveDraft(item)])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setField = (itemId: string, field: keyof TReceiveDraft, value: string) =>
    setDrafts((current) => ({ ...current, [itemId]: { ...current[itemId], [field]: value } }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    for (const item of transfer.items) {
      const message = checkReceiveDraft(item, drafts[item.id]);
      if (message) next[item.id] = message;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave(transfer, {
      lines: transfer.items.map((item) => ({
        transferItemId: item.id,
        quantityGood: toCount(drafts[item.id].good),
        quantityDamaged: toCount(drafts[item.id].damaged),
      })),
    });
  };

  const difference = transfer.items.reduce((sum, item) => {
    const draft = drafts[item.id];
    return sum + Math.max(toCount(draft.damaged), 0) + Math.max(getMissing(item, draft), 0);
  }, 0);

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-3 px-6 pt-5">
          <div>
            <p className="font-semibold">Counted good</p>
            <p className="text-display-xl">
              {Object.values(drafts).reduce((sum, d) => sum + Math.max(0, toCount(d.good)), 0)}{" "}
              <span className="text-body-sm">
                of {transfer.items.reduce((sum, l) => sum + l.quantitySent, 0)} sent
              </span>
            </p>
          </div>
          <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-28" />
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        {transfer.items.map((item) => {
          const draft = drafts[item.id];
          const idBase = `receive-${item.id}`;
          return (
            <fieldset key={item.id} className="flex flex-col gap-3 rounded-md p-3 shadow-card">
              <legend className="flex items-center gap-2 px-1 text-title-sm">
                <ProductTile name={item.product.name} className="size-10" />
                {item.product.name} · {item.quantitySent} sent
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                <Count
                  id={`${idBase}-good`}
                  label="Good"
                  value={draft.good}
                  onChange={(v) => setField(item.id, "good", v)}
                />
                <Count
                  id={`${idBase}-damaged`}
                  label="Damaged"
                  value={draft.damaged}
                  onChange={(v) => setField(item.id, "damaged", v)}
                />
                <div className="flex flex-col gap-1">
                  <Label htmlFor={`${idBase}-missing`}>Missing</Label>
                  <Input
                    id={`${idBase}-missing`}
                    value={Math.max(getMissing(item, draft), 0)}
                    readOnly
                    aria-describedby={`${idBase}-hint`}
                  />
                  <span id={`${idBase}-hint`} className="text-body-sm text-muted">
                    Sent minus good and damaged
                  </span>
                </div>
              </div>
              <FieldError>{errors[item.id]}</FieldError>
            </fieldset>
          );
        })}
        <p className="text-body-sm text-muted" aria-live="polite">
          {difference === 0
            ? "Everything arrived: the transfer will be Received."
            : `${difference} pieces differ: the transfer will be Received with a difference and the owner is told.`}
        </p>
        <FieldError>{serverError}</FieldError>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Confirm receipt
        </Button>
      </MultipageModal.Footer>
    </form>
  );
}

type TCountProps = { id: string; label: string; value: string; onChange: (value: string) => void };

function Count(props: TCountProps) {
  const { id, label, value, onChange } = props;

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input
        placeholder="0"
        id={id}
        inputMode="numeric"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
