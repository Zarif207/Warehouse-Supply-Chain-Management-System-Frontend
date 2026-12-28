import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { isApiError } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import type { TOpeningResult, TSaveCallbacks } from "../opening-balances.types";

type TConfirmOpeningDialogProps = {
  open: boolean;
  count: number;
  isSaving: boolean;
  onSave: (callbacks: TSaveCallbacks) => void;
  onClose: () => void;
};

export function ConfirmOpeningDialog(props: TConfirmOpeningDialogProps) {
  const { open, count, isSaving, onSave, onClose } = props;

  return (
    <MultipageModal
      open={open}
      onOpenChange={(next) => !next && onClose()}
      initialPageId="question"
    >
      <MultipageModal.Page
        id="question"
        title={`Save ${count} ${count === 1 ? "entry" : "entries"} as Opening?`}
        description="Check the three lists first. Saved entries cannot be changed or removed here."
      >
        <Question count={count} isSaving={isSaving} onSave={onSave} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

type TQuestionProps = Pick<TConfirmOpeningDialogProps, "count" | "isSaving" | "onSave">;

function Question(props: TQuestionProps) {
  const { count, isSaving, onSave } = props;
  const { goTo, requestClose } = useMultipageModalSelector();

  const save = () =>
    onSave({
      onSuccess: (result) =>
        goTo(MODAL_KEYS.success, {
          title: `${count} ${count === 1 ? "entry" : "entries"} saved`,
          message: describeResult(result),
        }),
      // The server's own words, for example which batch has another expiry date.
      onError: (error) =>
        goTo(MODAL_KEYS.error, {
          title: "Nothing was saved",
          message: isApiError(error) ? error.message : "Nothing was saved. Please try again.",
          actions: <RetryActions />,
        }),
    });

  return (
    <>
      <MultipageModal.Body>
        <p className="text-body-sm text-muted">
          Goods are put on the shelves you chose, and dues are added to the shop and supplier
          balances. All of it is saved together, or none of it.
        </p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" disabled={isSaving} onClick={requestClose}>
          Check again
        </BaseButton>
        <BaseButton isLoading={isSaving} onClick={save}>
          Save as Opening
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}

// Back on the question the same button saves again. Nothing was changed by the failed try.
function RetryActions() {
  const { close, goBack } = useMultipageModalSelector();
  return (
    <>
      <BaseButton variant="soft" onClick={close}>
        Close
      </BaseButton>
      <BaseButton onClick={goBack}>Try again</BaseButton>
    </>
  );
}

function describeResult(result: TOpeningResult) {
  const parts: string[] = [];
  if (result.goodsLines > 0) {
    parts.push(
      `${formatCount(result.pieces)} pieces on ${result.goodsLines} ${result.goodsLines === 1 ? "line" : "lines"}`,
    );
  }
  if (result.shopsUpdated > 0) {
    parts.push(`${result.shopsUpdated} ${result.shopsUpdated === 1 ? "shop" : "shops"}`);
  }
  if (result.suppliersUpdated > 0) {
    parts.push(
      `${result.suppliersUpdated} ${result.suppliersUpdated === 1 ? "supplier" : "suppliers"}`,
    );
  }
  return `Saved: ${parts.join(", ")}.`;
}
