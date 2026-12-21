import { Plus, Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { checkInvites, getFilledInvites, inviteRoleLabels } from "../onboarding-form";
import type { TInviteDraft, TInviteRole } from "../onboarding.types";
import { StepActions } from "./StepActions";

type TInviteStepProps = {
  invites: TInviteDraft[];
  onChange: (invites: TInviteDraft[]) => void;
  onBack: () => void;
  onSkip: () => void;
  onNext: () => void;
};

const roles = Object.keys(inviteRoleLabels) as TInviteRole[];

export function InviteStep(props: TInviteStepProps) {
  const { invites, onChange, onBack, onSkip, onNext } = props;
  const [errors, setErrors] = useState<Record<number, string>>({});
  const filledCount = getFilledInvites(invites).length;

  const setInvite = (key: number, changes: Partial<TInviteDraft>) =>
    onChange(invites.map((item) => (item.key === key ? { ...item, ...changes } : item)));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = checkInvites(invites);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    if (filledCount === 0) onSkip();
    else onNext();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-display-md">Invite your team</h1>
        <p className="text-body-sm text-muted">
          Everyone gets an email. The invitation works for 7 days. Choose the warehouses and
          permissions of your employees later on the Employees page.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {invites.map((invite, index) => (
          <div key={invite.key} className="flex flex-col gap-1">
            <div className="grid grid-cols-[1fr_auto] items-end gap-3 sm:grid-cols-[2fr_1fr_auto]">
              <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
                <Label htmlFor={`invite-email-${invite.key}`}>Email {index + 1}</Label>
                <Input
                  id={`invite-email-${invite.key}`}
                  type="email"
                  value={invite.email}
                  aria-invalid={errors[invite.key] ? true : undefined}
                  aria-describedby={
                    errors[invite.key] ? `invite-email-${invite.key}-error` : undefined
                  }
                  onChange={(event) => setInvite(invite.key, { email: event.target.value })}
                />
              </div>
              <div className="flex flex-col gap-1">
                <Label htmlFor={`invite-role-${invite.key}`}>Role</Label>
                <Select
                  id={`invite-role-${invite.key}`}
                  value={invite.role}
                  onChange={(event) =>
                    setInvite(invite.key, { role: event.target.value as TInviteRole })
                  }
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {inviteRoleLabels[role]}
                    </option>
                  ))}
                </Select>
              </div>
              <Button
                variant="icon"
                size="icon"
                className="mb-2"
                aria-label={`Remove email ${index + 1}`}
                disabled={invites.length === 1}
                onClick={() => onChange(invites.filter((item) => item.key !== invite.key))}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
            <FieldError id={`invite-email-${invite.key}-error`}>{errors[invite.key]}</FieldError>
          </div>
        ))}
        <Button
          variant="secondary"
          size="sm"
          className="w-fit"
          onClick={() =>
            onChange([
              ...invites,
              { key: Math.max(...invites.map((item) => item.key)) + 1, email: "", role: "staff" },
            ])
          }
        >
          <Plus aria-hidden="true" />
          Add another
        </Button>
      </div>
      <StepActions
        submitLabel={filledCount > 0 ? "Send invitations" : "Continue"}
        onBack={onBack}
        onSkip={onSkip}
      />
    </form>
  );
}
