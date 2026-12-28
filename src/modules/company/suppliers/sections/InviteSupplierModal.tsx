"use client";

import { Check, Mail, X } from "lucide-react";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import {
  useMultipageModalPayload,
  useMultipageModalSelector,
} from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { ShareLink } from "@/components/ShareLink";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { useInviteSupplier } from "../services/suppliers.service.hooks";
import {
  invitationValidDays,
  type TSupplierDetail,
  type TSupplierInvitation,
} from "../suppliers.types";

type TInviteSupplierModalProps = {
  supplier: TSupplierDetail;
  companyName: string;
  isOpen: boolean;
  onClose: () => void;
};

export function InviteSupplierModal(props: TInviteSupplierModalProps) {
  const { supplier, companyName, isOpen, onClose } = props;
  const person = supplier.contactPerson ?? supplier.name;

  return (
    <MultipageModal
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      initialPageId="ask"
      fullScreenOnPhone
    >
      <MultipageModal.Page
        id="ask"
        title={`Invite ${supplier.name}`}
        description={`${person} can then answer your orders online`}
      >
        <AskPage supplier={supplier} />
      </MultipageModal.Page>
      <MultipageModal.Page id="sent" title="Invitation sent" hideHeader isFinal>
        <SentPage person={person} companyName={companyName} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

const theySee = [
  "Orders you sent to them",
  "What arrived, and what was broken",
  "What you owe them",
];
const theyDoNotSee = ["Your stock and your shops", "Your other suppliers"];

function AskPage(props: { supplier: TSupplierDetail }) {
  const { supplier } = props;
  const { goTo, close } = useMultipageModalSelector();
  const invite = useInviteSupplier(supplier.id);
  const { email, name } = supplier;

  const send = () => {
    invite.mutate(undefined, {
      onSuccess: (invitation) => goTo("sent", invitation),
      onError: (error) =>
        goTo(MODAL_KEYS.error, {
          actions: <RetryActions />,
          message:
            isApiError(error) && error.code === "SUPPLIER_ALREADY_LINKED"
              ? `${name} already uses the portal`
              : isApiError(error)
                ? error.message
                : "Nothing was sent. Please try again.",
        }),
    });
  };

  return (
    <>
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-3 px-5 pt-4">
          <div className="pb-3">
            <p className="text-title-md">{name}</p>
            <p className="text-body-sm">Invite to the supplier portal</p>
          </div>
          <WarehouseArt
            name={name}
            goods={supplier.products.map((product) => ({ name: product.name, category: null }))}
            className="w-24"
          />
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        {email ? (
          <TextField
            placeholder="name@company.com"
            label="Email"
            icon={Mail}
            hint="The invitation works only for this address"
            value={email}
            readOnly
            tabIndex={-1}
            onChange={() => undefined}
          />
        ) : (
          <p className="rounded-sm bg-warning-soft px-4 py-3 text-body-sm text-warning">
            {name} has no email yet. Until they can be invited, record their answers by phone.
          </p>
        )}
        <div className="flex flex-col gap-3 rounded-md border border-hairline p-5">
          <p className="font-semibold">They will see</p>
          <ul className="flex flex-col gap-2 text-body-sm">
            {theySee.map((line) => (
              <li key={line} className="flex items-center gap-3">
                <Check className="size-4 shrink-0 text-success" aria-label="Yes" />
                {line}
              </li>
            ))}
            {theyDoNotSee.map((line) => (
              <li key={line} className="flex items-center gap-3 text-muted">
                <X className="size-4 shrink-0" aria-label="No" />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-body-sm text-muted">Works for {invitationValidDays} days</p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Not now
        </BaseButton>
        <BaseButton onClick={send} isLoading={invite.isPending} disabled={!email}>
          Send invitation
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}

// Back on the first page the same button sends it again.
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

function SentPage(props: { person: string; companyName: string }) {
  const { person, companyName } = props;
  const { close } = useMultipageModalSelector();
  const invitation = useMultipageModalPayload<TSupplierInvitation>("sent");
  if (!invitation) return null;

  return (
    <MultipageModal.Body className="items-center py-8 text-center">
      <span className="flex size-18 items-center justify-center rounded-full bg-success-soft text-success">
        <Check className="size-8" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <h2 className="text-display-xl text-balance wrap-anywhere">Sent to {invitation.email}</h2>
        <p className="text-body-md text-muted">Works until {formatDate(invitation.expiresAt)}</p>
      </div>
      <ShareLink
        url={invitation.inviteUrl}
        message={`${companyName} invites you to answer its orders on StockFlow: ${invitation.inviteUrl}`}
        note={`Until ${person} accepts, you still record the answers by phone.`}
      />
      <BaseButton variant="secondary" className="w-full" onClick={close}>
        Done
      </BaseButton>
    </MultipageModal.Body>
  );
}
