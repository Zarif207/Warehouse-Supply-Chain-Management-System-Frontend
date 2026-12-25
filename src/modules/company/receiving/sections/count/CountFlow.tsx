"use client";

import { useState } from "react";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { isApiError } from "@/lib/apiError";
import { todayInDhaka } from "@/lib/formatDate";
import { setUrlParams } from "@/lib/urlFilters";
import type { TReceipt } from "@/modules/company/purchase-orders/purchase-orders.types";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { readCountDraft, removeCountDraft, writeCountDraft } from "../../count-drafts";
import {
  buildReceiptValues,
  findProblem,
  getArrived,
  getLineTotals,
  getOwed,
  getTotals,
  newPart,
  startDraft,
  type TProblem,
} from "../../receiving-calc";
import type { TArrival, TCountDraft, TCountPart, TReceivingLine } from "../../receiving.types";
import { useCreateReceipt } from "../../services/receiving.service.hooks";
import { useIsWide } from "../../use-is-wide";
import { BatchFields } from "./BatchFields";
import { CountStep } from "./CountStep";
import { FlowSteps } from "./FlowSteps";
import { QualityStep } from "./QualityStep";
import { ReceiptStep } from "./ReceiptStep";

type TControls = ReturnType<typeof useMultipageModalSelector>;

type TCountFlowProps = {
  // The delivery as it was when counting started: saving it must not change what is on screen.
  arrival: TArrival;
  isOpen: boolean;
  onClose: () => void;
  base: string;
};

export function CountFlow(props: TCountFlowProps) {
  const { arrival, isOpen, onClose, base } = props;
  const { activeCompany, me } = useWorkspaceSession();
  const scope = `${activeCompany.id}:${me.user.id}`;
  const orderId = arrival.purchaseOrder.id;
  const [draft, setDraft] = useState(() => startDraft(arrival, readCountDraft(scope, orderId)));
  const [problem, setProblem] = useState<TProblem | null>(null);
  const [receipt, setReceipt] = useState<TReceipt | null>(null);
  const createReceipt = useCreateReceipt();
  const isWide = useIsWide();
  const today = todayInDhaka();
  const { parts } = draft;

  const update = (next: TCountDraft) => {
    setDraft(next);
    writeCountDraft(scope, orderId, next);
    setProblem(null);
    // Not while it is on its way: resetting then would lose the answer.
    if (createReceipt.isError) createReceipt.reset();
  };
  const updatePart = (key: string, patch: Partial<TCountPart>) => {
    update({
      ...draft,
      parts: parts.map((part) => (part.key === key ? { ...part, ...patch } : part)),
    });
  };

  const save = (controls: TControls) => {
    const found = findProblem(arrival, parts, today);
    if (found) {
      setProblem(found);
      // The message stands beside the field it is about; phones keep batch and date on their own page.
      const page = !isWide && found.field !== "count" ? "batch" : "count";
      controls.goTo(`${page}-${found.partKey}`);
      return;
    }
    const values = buildReceiptValues(arrival, draft, today);
    const body = JSON.stringify(values);
    const idempotencyKey = draft.sent?.body === body ? draft.sent.key : crypto.randomUUID();
    const sent = { ...draft, sent: { key: idempotencyKey, body } };
    setDraft(sent);
    writeCountDraft(scope, orderId, sent);
    createReceipt.mutate(
      { purchaseOrderId: orderId, values, idempotencyKey },
      {
        onSuccess: (saved) => {
          removeCountDraft(scope, orderId);
          setReceipt(saved);
          controls.goTo("receipt");
        },
      },
    );
  };

  // After a part is checked (or nothing of it came) comes the next part, and then the save.
  const goOn = (index: number, controls: TControls) => {
    const next = parts[index + 1];
    if (next) controls.goTo(`count-${next.key}`);
    else save(controls);
  };

  const hasBatch = (part: TCountPart) => part.batch.trim() !== "" && part.expiry !== "";

  // Leaving the batch fields: they must be filled before the quality check.
  const goToCheck = (part: TCountPart, line: TReceivingLine, controls: TControls) => {
    if (line.product.tracksBatch && !hasBatch(part)) {
      setProblem({
        partKey: part.key,
        field: part.batch.trim() ? "expiry" : "batch",
        message: part.batch.trim()
          ? "Choose the expiry date."
          : "Type the batch number on the carton.",
      });
      return;
    }
    controls.goTo(`check-${part.key}`);
  };

  const addBatch = (index: number, line: TReceivingLine, controls: TControls) => {
    const own = parts.filter((part) => part.itemId === line.purchaseOrderItemId);
    const added = newPart(line.purchaseOrderItemId, own.length + 1);
    update({ ...draft, parts: [...parts.slice(0, index + 1), added, ...parts.slice(index + 1)] });
    controls.goTo(`count-${added.key}`);
  };

  const error = createReceipt.error;
  const saveMessage = error
    ? isApiError(error) && error.kind === "conflict"
      ? `${error.message} Close this and open the delivery again to see what is still expected.`
      : error.message
    : "";
  const totals = getTotals(arrival, parts, today);
  const isSaving = createReceipt.isPending;

  return (
    <MultipageModal
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      initialPageId={`count-${parts[0]?.key}`}
      fullScreenOnPhone
    >
      {parts.map((part, index) => {
        const line = arrival.lines.find((row) => row.purchaseOrderItemId === part.itemId);
        if (!line) return null;
        const arrived = getArrived(part, line);
        const isLast = index === parts.length - 1;
        const own = problem?.partKey === part.key ? problem : null;
        const description = `${arrival.purchaseOrder.poNumber} from ${arrival.supplier.name}${
          parts.length > 1 ? `, ${index + 1} of ${parts.length}` : ""
        }`;
        const asksBatchNext = !isWide && line.product.tracksBatch;
        let nextLabel = asksBatchNext ? "Next: batch and expiry" : "Next: check quality";
        // A typed 0 means nothing of it came, so there is no quality to check.
        const isUncounted = part.cartons === "" && part.pieces === "";
        if (arrived === 0 && !isUncounted) nextLabel = isLast ? "Save the receipt" : "Next product";

        return [
          <MultipageModal.Page
            key={`count-${part.key}`}
            id={`count-${part.key}`}
            title="Count the delivery"
            description={description}
            size="lg"
          >
            <CountStep
              line={line}
              part={part}
              arrivedOfLine={getLineTotals(parts, line, today).arrived}
              isPartly={arrival.status === "PARTLY_RECEIVED"}
              isWide={isWide}
              problem={own}
              nextLabel={nextLabel}
              isNextBlocked={isUncounted || (arrived === 0 && isLast && totals.arrived === 0)}
              isSaving={isSaving}
              message={saveMessage}
              onChange={(patch) => updatePart(part.key, patch)}
              onNext={(controls) => {
                if (arrived === 0) goOn(index, controls);
                else if (asksBatchNext) controls.goTo(`batch-${part.key}`);
                else goToCheck(part, line, controls);
              }}
            />
          </MultipageModal.Page>,
          // Phones only: the batch and the date get a page of their own.
          <MultipageModal.Page
            key={`batch-${part.key}`}
            id={`batch-${part.key}`}
            title="Batch and expiry"
            description={line.product.name}
            size="lg"
          >
            <BatchStep
              part={part}
              problem={own}
              onChange={(patch) => updatePart(part.key, patch)}
              onNext={(controls) => goToCheck(part, line, controls)}
            />
          </MultipageModal.Page>,
          <MultipageModal.Page
            key={`check-${part.key}`}
            id={`check-${part.key}`}
            title="Check the quality"
            description={description}
            size="lg"
          >
            <QualityStep
              line={line}
              part={part}
              today={today}
              damageNote={draft.damageNote}
              message={saveMessage}
              nextLabel={isLast ? "Save the receipt" : "Next product"}
              isSaving={isSaving}
              isOffline={createReceipt.isPaused}
              onChange={(patch) => updatePart(part.key, patch)}
              onNoteChange={(damageNote) => update({ ...draft, damageNote })}
              onAddBatch={(controls) => addBatch(index, line, controls)}
              onNext={(controls) => goOn(index, controls)}
            />
          </MultipageModal.Page>,
        ];
      })}
      <MultipageModal.Page
        id="receipt"
        title={receipt?.grnNumber ?? "Goods receipt"}
        description="Saved"
        size="lg"
        isFinal
      >
        {receipt ? (
          <ReceiptStep
            receipt={receipt}
            arrival={arrival}
            companyName={activeCompany.name}
            owed={getOwed(arrival, parts, today)}
            base={base}
            onClose={onClose}
            onNextDelivery={() => {
              onClose();
              // Back to the list, which is a view of its own on a phone.
              setUrlParams({ order: "" });
            }}
          />
        ) : null}
      </MultipageModal.Page>
    </MultipageModal>
  );
}

type TBatchStepProps = {
  part: TCountPart;
  problem: TProblem | null;
  onChange: (patch: Partial<TCountPart>) => void;
  onNext: (controls: TControls) => void;
};

function BatchStep(props: TBatchStepProps) {
  const { part, problem, onChange, onNext } = props;
  const controls = useMultipageModalSelector();

  return (
    <>
      <MultipageModal.Body>
        <FlowSteps current={1} />
        <BatchFields part={part} problem={problem} onChange={onChange} />
        <FormError message={problem?.field === "count" ? problem.message : ""} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={controls.close}>
          Save for later
        </BaseButton>
        <BaseButton onClick={() => onNext(controls)}>Next: check quality</BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
