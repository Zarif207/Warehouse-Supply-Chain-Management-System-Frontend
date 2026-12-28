"use client";

import { useState, type FormEvent } from "react";
import { TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";

type TAddZoneModalProps = {
  isOpen: boolean;
  suggestion: string;
  taken: string[];
  onAdd: (name: string) => void;
  onClose: () => void;
};

export function AddZoneModal(props: TAddZoneModalProps) {
  const { isOpen, suggestion, taken, onAdd, onClose } = props;

  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="zone">
      <MultipageModal.Page
        id="zone"
        title="Add a zone"
        description="A part of the warehouse floor."
      >
        <AddZoneForm suggestion={suggestion} taken={taken} onAdd={onAdd} onClose={onClose} />
      </MultipageModal.Page>
    </MultipageModal>
  );
}

function AddZoneForm(props: Omit<TAddZoneModalProps, "isOpen">) {
  const { suggestion, taken, onAdd, onClose } = props;
  const [name, setName] = useState(suggestion);
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Enter the zone name.");
      return;
    }
    if (taken.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      setError("A zone with this name is already here.");
      return;
    }
    onAdd(trimmed);
    onClose();
  };

  return (
    <form onSubmit={submit} noValidate>
      <MultipageModal.Body>
        <TextField
          placeholder="Dry goods"
          label="Zone name"
          value={name}
          error={error}
          maxLength={40}
          onChange={(value) => {
            setName(value);
            setError("");
          }}
        />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={onClose}>
          Cancel
        </BaseButton>
        <BaseButton type="submit">Add zone</BaseButton>
      </MultipageModal.Footer>
    </form>
  );
}
