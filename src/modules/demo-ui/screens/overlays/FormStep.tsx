import type { FormEvent, ReactNode } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  type TModalResultPayload,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";

type TFormStepProps = {
  next: string;
  label: string;
  // Shown on the success page when this is the last step.
  done?: TModalResultPayload;
  isDisabled?: boolean;
  children: ReactNode;
};

export function FormStep(props: TFormStepProps) {
  const { next, label, done, isDisabled = false, children } = props;
  const { close, goTo } = useMultipageModalSelector();
  const submit = (event: FormEvent) => {
    event.preventDefault();
    goTo(next, next === MODAL_KEYS.success ? done : undefined);
  };

  return (
    <form onSubmit={submit}>
      <MultipageModal.Body>{children}</MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="soft" onClick={close}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" disabled={isDisabled}>
          {label}
        </BaseButton>
      </MultipageModal.Footer>
    </form>
  );
}
