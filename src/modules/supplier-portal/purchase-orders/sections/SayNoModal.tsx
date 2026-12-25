import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { isApiError } from "@/lib/apiError";
import type { useAnswerPortalOrder } from "../../services/portal.service.hooks";

type TSayNoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  poNumber: string;
  companyName: string;
  reason: string;
  answer: ReturnType<typeof useAnswerPortalOrder>;
};

export function SayNoModal(props: TSayNoModalProps) {
  const { isOpen, onClose, poNumber, companyName, reason, answer } = props;

  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page
        id="ask"
        size="sm"
        title={`Say no to ${poNumber}?`}
        description="This cannot be taken back"
      >
        <AskPage companyName={companyName} reason={reason} answer={answer} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

type TAskPageProps = Pick<TSayNoModalProps, "companyName" | "reason" | "answer">;

// After the answer the order's page shows "You said no", so there is no success page here.
function AskPage(props: TAskPageProps) {
  const { companyName, reason, answer } = props;
  const { goTo, close } = useMultipageModalSelector();

  const send = () => {
    answer.mutate(
      { kind: "decline", reason },
      {
        onSuccess: close,
        onError: (error) => {
          // The order moved on: the page behind says what happened.
          if (isApiError(error) && error.kind === "conflict") return close();
          goTo(MODAL_KEYS.error, { message: error.message });
        },
      },
    );
  };

  return (
    <>
      <MultipageModal.Body>
        <p className="text-body-md">{companyName} will see your reason:</p>
        <p className="rounded-sm bg-surface-soft px-4 py-3 text-body-sm break-words">{reason}</p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Go back
        </BaseButton>
        <BaseButton variant="danger" onClick={send} isLoading={answer.isPending}>
          Say no
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
