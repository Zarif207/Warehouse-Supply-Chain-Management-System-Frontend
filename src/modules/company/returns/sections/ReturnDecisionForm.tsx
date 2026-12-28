import { useState } from "react";
import { ProductTile } from "@/components/art/ProductTile";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { FieldError } from "@/components/ui/field-error";
import { Select } from "@/components/ui/select";
import { formatMoney } from "@/lib/money";
import { cn } from "@/lib/cn";
import { useWarehouseMap } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import {
  type TDisposition,
  type TQuarantineRow,
  type TReturn,
  returnReasonLabels,
} from "../returns.types";
import { useDecideQuarantine } from "../services/returns.service.hooks";

type TProps = { item: TReturn; quarantine: TQuarantineRow[]; onClose: () => void };
type TDraft = { disposition: TDisposition | ""; shelfId: string };
const choices: { value: TDisposition; label: string; hint: string }[] = [
  { value: "RETURN_TO_SUPPLIER", label: "Send back", hint: "Return to the supplier" },
  { value: "PUT_BACK", label: "Put on the shelf", hint: "The pieces can be sold again" },
  { value: "DISPOSE", label: "Throw away", hint: "The pieces count as a loss" },
];
export function ReturnDecisionForm(props: TProps) {
  const { item, onClose } = props;
  return (
    <MultipageModal open onOpenChange={(next) => !next && onClose()} initialPageId="decision">
      <MultipageModal.Page
        id="decision"
        size="lg"
        title="Decide what happens"
        description={`${item.returnNumber}, ${item.shop.name}`}
      >
        <DecisionContent {...props} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function DecisionContent({ item, quarantine }: TProps) {
  const { goTo, requestClose } = useMultipageModalSelector();
  const decide = useDecideQuarantine();
  const map = useWarehouseMap(item.warehouse.id);
  const [draft, setDraft] = useState<Record<string, TDraft>>(() =>
    Object.fromEntries(item.items.map((line) => [line.id, { disposition: "", shelfId: "" }])),
  );
  const [confirmed, setConfirmed] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const shelves = (map.data?.zones ?? [])
    .flatMap((zone) => zone.racks.flatMap((rack) => rack.shelves))
    .filter((shelf) => shelf.type === "SHELF" && shelf.isActive && shelf.state !== "BLOCKED");
  const open = item.items.filter((line) => !line.decision && !saved.includes(line.id));
  const pieces = open.reduce((n, line) => n + line.quantity, 0);
  function update(id: string, changes: Partial<TDraft>) {
    setDraft((current) => ({ ...current, [id]: { ...current[id], ...changes } }));
  }
  function review() {
    if (
      open.some(
        (line) =>
          !draft[line.id].disposition ||
          (draft[line.id].disposition === "PUT_BACK" && !draft[line.id].shelfId),
      )
    ) {
      setError("Choose a decision and shelf where needed for every returned item.");
      return;
    }
    if (
      open.some(
        (line) =>
          !quarantine.some(
            (row) =>
              row.sourceId === item.id &&
              row.product.id === line.product.id &&
              row.batch?.id === line.batch?.id,
          ),
      )
    ) {
      setError("Some pieces are no longer in quarantine. Close and refresh the list.");
      return;
    }
    setError("");
    setConfirmed(true);
  }
  async function save() {
    setError("");
    setBusy(true);
    try {
      for (const line of open) {
        const row = quarantine.find(
          (row) =>
            row.sourceId === item.id &&
            row.product.id === line.product.id &&
            row.batch?.id === line.batch?.id,
        );
        const selected = draft[line.id];
        if (!row || !selected.disposition)
          throw new Error("This item is not available for a decision.");
        await decide.mutateAsync({
          stockBalanceId: row.id,
          returnId: item.id,
          quantity: line.quantity,
          disposition: selected.disposition,
          targetShelfId: selected.disposition === "PUT_BACK" ? selected.shelfId : undefined,
        });
        setSaved((current) => [...current, line.id]);
      }
      goTo(MODAL_KEYS.success, {
        title: `${item.returnNumber} decided`,
        message: "The decisions have been recorded.",
        artwork: (
          <div className="w-full rounded-md p-4 text-left shadow-card">
            {item.items.map((line) => (
              <div
                key={line.id}
                className="flex justify-between gap-2 border-b border-hairline-soft py-2"
              >
                <span>
                  {line.product.name} · {line.quantity} pieces
                </span>
                <strong>
                  {
                    choices.find(
                      (c) => c.value === (line.decision?.disposition ?? draft[line.id].disposition),
                    )?.label
                  }
                </strong>
              </div>
            ))}
            <p className="pt-3">Warehouse: {item.warehouse.name}</p>
          </div>
        ),
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the decisions.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <div className="bg-primary text-on-primary">
        <div className="flex items-center justify-between gap-3 p-5">
          <div>
            <p className="font-semibold">{confirmed ? "Ready to decide" : "In quarantine"}</p>
            <p className="text-display-xl">
              {pieces} <span className="text-title-sm">pieces</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {open.slice(0, 4).map((line) => (
              <ProductTile key={line.id} name={line.product.name} className="size-12" />
            ))}
          </div>
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        {item.items.map((line) => {
          const current = draft[line.id];
          const complete = Boolean(line.decision || saved.includes(line.id));
          return (
            <section key={line.id} className="space-y-3 rounded-md p-3 shadow-card">
              <div className="flex items-center gap-3">
                <ProductTile name={line.product.name} className="size-10" />
                <div className="flex-1">
                  <h3 className="text-title-sm">{line.product.name}</h3>
                  <p className="text-body-sm text-muted">
                    Batch {line.batch?.batchNumber ?? "Not recorded"},{" "}
                    {returnReasonLabels[line.reason]}
                  </p>
                </div>
                <strong>{line.quantity}</strong>
              </div>
              {complete || confirmed ? (
                <p className="text-body-sm">
                  {
                    choices.find(
                      (c) => c.value === (line.decision?.disposition ?? current.disposition),
                    )?.label
                  }
                  {line.decision?.targetShelf
                    ? ` · ${line.decision.targetShelf.code}`
                    : current.shelfId
                      ? ` · ${shelves.find((s) => s.id === current.shelfId)?.code ?? "Selected shelf"}`
                      : ""}
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-3">
                  {choices.map((choice) => (
                    <button
                      key={choice.value}
                      type="button"
                      disabled={choice.value === "PUT_BACK" && line.reason === "EXPIRED"}
                      aria-pressed={current.disposition === choice.value}
                      onClick={() => update(line.id, { disposition: choice.value })}
                      className={cn(
                        "rounded-md p-3 text-left shadow-card disabled:opacity-50",
                        current.disposition === choice.value && "bg-primary-soft text-primary-text",
                      )}
                    >
                      <strong>{choice.label}</strong>
                      <p className="text-caption">{choice.hint}</p>
                    </button>
                  ))}
                </div>
              )}
              {!complete && !confirmed && current.disposition === "PUT_BACK" && (
                <Select
                  aria-label={`Shelf for ${line.product.name}`}
                  value={current.shelfId}
                  onChange={(event) => update(line.id, { shelfId: event.target.value })}
                >
                  <option value="">Which shelf?</option>
                  {shelves.map((shelf) => (
                    <option value={shelf.id} key={shelf.id}>
                      {shelf.code}
                    </option>
                  ))}
                </Select>
              )}
            </section>
          );
        })}
        <p className="text-body-sm">
          Credit to the shop: <strong>{formatMoney(item.creditAmount)}</strong>
        </p>
        {confirmed && <p className="text-title-sm">Save these decisions?</p>}
        <FieldError>{error}</FieldError>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton
          variant="secondary"
          disabled={busy}
          onClick={() => (confirmed ? setConfirmed(false) : requestClose())}
        >
          {confirmed ? "Back" : "Close"}
        </BaseButton>
        {open.length > 0 && (
          <BaseButton disabled={busy} onClick={confirmed ? save : review}>
            {confirmed ? "Save decisions" : "Continue"}
          </BaseButton>
        )}
      </MultipageModal.Footer>
    </>
  );
}
