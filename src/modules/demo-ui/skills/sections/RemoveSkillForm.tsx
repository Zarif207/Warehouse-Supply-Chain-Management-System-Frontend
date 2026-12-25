"use client";

import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";

type TRemoveSkillFormProps = {
  name: string;
  onCancel: () => void;
  onRemove: (name: string) => void;
};

export function RemoveSkillForm(props: TRemoveSkillFormProps) {
  const { name, onCancel, onRemove } = props;

  return (
    <>
      <MultipageModal.Body>
        <p className="text-body-md">
          They will no longer be suggested for work that needs it. You can add it again later.
        </p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="soft" onClick={onCancel}>
          Cancel
        </BaseButton>
        <BaseButton
          variant="danger"
          onClick={() => {
            onRemove(name);
            onCancel();
          }}
        >
          Remove {name}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
