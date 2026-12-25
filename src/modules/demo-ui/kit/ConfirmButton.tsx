"use client";

import type { ComponentProps } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";

type TConfirmButtonProps = {
  // The question names the thing: "Delete PO-2048?"
  title: string;
  // What is lost, and what stays.
  consequence: string;
  confirmLabel: string;
  keepLabel: string;
  isDanger?: boolean;
  onConfirm: () => void;
  trigger: ComponentProps<typeof BaseButton>;
};

// A button that asks first. The safe answer comes first and has the focus.
export function ConfirmButton(props: TConfirmButtonProps) {
  return (
    <MultipageModal>
      <Trigger {...props.trigger} />
      <MultipageModal.Page id="confirm" title={props.title} size="sm">
        <Question {...props} />
      </MultipageModal.Page>
    </MultipageModal>
  );
}

function Trigger(props: ComponentProps<typeof BaseButton>) {
  const { open } = useMultipageModalSelector();
  return <BaseButton {...props} onClick={() => open("confirm")} />;
}

function Question(props: TConfirmButtonProps) {
  const { consequence, confirmLabel, keepLabel, isDanger = false, onConfirm } = props;
  const { close } = useMultipageModalSelector();
  return (
    <>
      <MultipageModal.Body>
        <p className="text-body-md">{consequence}</p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="soft" onClick={close}>
          {keepLabel}
        </BaseButton>
        <BaseButton
          variant={isDanger ? "danger" : "primary"}
          onClick={() => {
            onConfirm();
            close();
          }}
        >
          {confirmLabel}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
