"use client";

import { useState } from "react";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import type { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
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
  getOwed,
  newPart,
  startDraft,
  type TProblem,
} from "../../receiving-calc";
import type { TArrival, TCountDraft, TCountPart, TReceivingLine } from "../../receiving.types";
import { useCreateReceipt } from "../../services/receiving.service.hooks";
import { CountStep } from "./CountStep";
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
      // The message stands beside the field it is about.
      setProblem(found);
      controls.goTo("count");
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

  // Only what arrived has a quality to check.
  const checked = parts.filter((part) => {
    const line = arrival.lines.find((row) => row.purchaseOrderItemId === part.itemId);
    return line !== undefined && getArrived(part, line) > 0;
  });

  // After a part is checked comes the next one, and then the save.
  const goOn = (key: string, controls: TControls) => {
    const next = checked[checked.findIndex((part) => part.key === key) + 1];
    if (next) controls.goTo(`check-${next.key}`);
    else save(controls);
  };

  // Batch and date must be there before the check. More than expected is allowed here, because
  // some of it may still be marked as damaged.
  const startCheck = (controls: TControls) => {
    const found = findProblem(arrival, parts, today);
    if (found && found.field !== "count") {
      setProblem(found);
      return;
    }
    if (checked[0]) controls.goTo(`check-${checked[0].key}`);
  };

  const addBatch = (line: TReceivingLine, controls: TControls) => {
    const own = parts.filter((part) => part.itemId === line.purchaseOrderItemId);
    const added = newPart(line.purchaseOrderItemId, own.length + 1);
    const after = parts.findLastIndex((part) => part.itemId === line.purchaseOrderItemId);
    update({ ...draft, parts: parts.toSpliced(after + 1, 0, added) });
    controls.goTo("count");
  };

  const error = createReceipt.error;
  const saveMessage = error
    ? isApiError(error) && error.kind === "conflict"
      ? `${error.message} Close this and open the delivery again to see what is still expected.`
      : error.message
    : "";
  const isSaving = createReceipt.isPending;

  return (
    <MultipageModal
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      initialPageId="count"
      fullScreenOnPhone
    >
      <MultipageModal.Page
        id="count"
        title="Count the delivery"
        description={`${arrival.purchaseOrder.poNumber} from ${arrival.supplier.name}`}
        size="xl"
      >
        <CountStep
          arrival={arrival}
          parts={parts}
          today={today}
          problem={problem}
          message={saveMessage}
          isSaving={isSaving}
          onPartChange={updatePart}
          onNext={startCheck}
        />
      </MultipageModal.Page>
      {parts.map((part, index) => {
        const line = arrival.lines.find((row) => row.purchaseOrderItemId === part.itemId);
        if (!line) return null;
        const isLast = checked.at(-1)?.key === part.key;

        return (
          <MultipageModal.Page
            key={`check-${part.key}`}
            id={`check-${part.key}`}
            title="Check the quality"
            description={`${arrival.purchaseOrder.poNumber} from ${arrival.supplier.name}${
              parts.length > 1 ? `, ${index + 1} of ${parts.length}` : ""
            }`}
            size="xl"
            hidesBack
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
              onAddBatch={(controls) => addBatch(line, controls)}
              onNext={(controls) => goOn(part.key, controls)}
            />
          </MultipageModal.Page>
        );
      })}
      <MultipageModal.Page
        id="receipt"
        title="Receipt saved"
        description={
          receipt
            ? `${receipt.grnNumber} for ${receipt.purchaseOrder.poNumber} from ${arrival.supplier.name}`
            : undefined
        }
        size="xl"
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
