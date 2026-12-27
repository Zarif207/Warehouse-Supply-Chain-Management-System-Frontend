"use client";

import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { TCompany } from "../companies.types";
import { useCompanyCommand } from "../services/companies.service.hooks";
import { CompanyHouse } from "./CompanyHouse";

type TStatusChangeDialogProps = { company: TCompany | null; onCancel: () => void };

export function StatusChangeDialog(props: TStatusChangeDialogProps) {
  const { company, onCancel } = props;
  if (!company) return null;
  const reopening = company.status === "SUSPENDED";
  return (
    <MultipageModal
      open
      onOpenChange={(open) => !open && onCancel()}
      initialPageId="confirm"
      overlayDismiss="never"
    >
      <MultipageModal.Page
        id="confirm"
        title={reopening ? `Let ${company.name} in again?` : `Suspend ${company.name}?`}
      >
        <Decision company={company} onCancel={onCancel} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function Decision(props: { company: TCompany; onCancel: () => void }) {
  const { company, onCancel } = props;
  const { goTo } = useMultipageModalSelector();
  const command = useCompanyCommand();
  const [reason, setReason] = useState("");
  const [typed, setTyped] = useState("");
  const reopen = company.status === "SUSPENDED";
  const confirmation = company.name.trim().split(/\s+/)[0].toUpperCase();
  const canConfirm =
    reopen || (reason.trim().length > 0 && typed.trim().toUpperCase() === confirmation);
  return (
    <>
      <MultipageModal.Body>
        <div className="rounded-md bg-primary-soft p-4">
          <CompanyHouse warehouses={company.warehousesUsed} suspended={!reopen} />
        </div>
        <p>
          {reopen
            ? "The users of this company can open their workspace again."
            : `${company.usersUsed} people will not be able to work until you open it again. Nothing is deleted.`}
        </p>
        {!reopen ? (
          <div className="flex flex-col gap-3">
            <Label htmlFor="suspend-reason">Why?</Label>
            <Textarea
              id="suspend-reason"
              value={reason}
              placeholder="For example, payment overdue"
              onChange={(event) => setReason(event.target.value)}
            />
            <p className="text-body-sm text-muted">The reason is not saved.</p>
            <Label htmlFor="suspend-confirmation">Type {confirmation} to go on</Label>
            <Input
              id="suspend-confirmation"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              placeholder={confirmation}
            />
          </div>
        ) : null}
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" disabled={command.isPending} onClick={onCancel}>
          {reopen ? "Keep closed" : "Keep it open"}
        </BaseButton>
        <BaseButton
          disabled={!canConfirm}
          isLoading={command.isPending}
          onClick={() =>
            command.mutate(
              { company, command: reopen ? "reactivate" : "suspend" },
              {
                onSuccess: () =>
                  goTo(MODAL_KEYS.success, {
                    title: reopen ? "Company is active again" : "Company suspended",
                    message: `${company.name} has been updated.`,
                  }),
                onError: (error) =>
                  goTo(MODAL_KEYS.error, {
                    message: `The company stayed as it was. ${error.message}`,
                  }),
              },
            )
          }
        >
          {reopen ? "Let them in again" : "Suspend company"}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
