import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { FieldError } from "@/components/ui/field-error";
import { formatMoney } from "@/lib/money";
import type { TPlan } from "../../settings.types";
import { useChangePlan } from "../services/subscription.service.hooks";
import { describeLimits } from "../subscription-status";

export function ChangePlanDialog({ plan, onClose }: { plan: TPlan | null; onClose: () => void }) {
  if (!plan) return null;
  return (
    <MultipageModal open onOpenChange={(next) => !next && onClose()} initialPageId="question">
      <MultipageModal.Page
        id="question"
        title={`Choose ${plan.name}?`}
        description="Payment runs in test mode. No real money is charged."
      >
        <Question plan={plan} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function Question({ plan }: { plan: TPlan }) {
  const { goTo, requestClose } = useMultipageModalSelector();
  const change = useChangePlan();
  const [error, setError] = useState("");
  return (
    <>
      <div className="bg-primary text-on-primary">
        <div className="p-5">
          <p className="text-title-sm">{plan.name}</p>
          <p className="text-display-xl">
            {formatMoney(plan.monthlyPrice)} <span className="text-body-sm">a month</span>
          </p>
          <p className="text-body-sm">{describeLimits(plan)}</p>
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        <FieldError>{error}</FieldError>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose}>
          Cancel
        </BaseButton>
        <BaseButton
          isLoading={change.isPending}
          onClick={() =>
            change.mutate(plan.id, {
              onSuccess: () =>
                goTo(MODAL_KEYS.success, {
                  title: `${plan.name} plan is active`,
                  message: "Test mode: no real money was charged.",
                }),
              onError: (e) => setError(e.message),
            })
          }
        >
          Confirm plan
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
