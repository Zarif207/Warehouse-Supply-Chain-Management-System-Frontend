"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FormError } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { isApiError } from "@/lib/apiError";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import type { TInvitationLookup } from "@/types/session/invitation.types";
import { authErrorMessage } from "../../auth-errors";
import { clearPendingInvitation } from "../pending-invitation";
import { useAcceptInvitation, useSignInAndAccept } from "../services/invitation.service.hooks";
import { InvitationSkeleton, LockedEmail, OtherAccount } from "./InvitationParts";
import { ConfirmEmail, NewPersonForm } from "./SignInChoices";

type TStep = "login" | "new" | "confirm";

// Screen 18.1: a supplier says yes to a company that wants to send orders here.
export function SupplierInvitation(props: { token: string; invitation: TInvitationLookup }) {
  const { token, invitation } = props;
  const { companyName, invitedEmail } = invitation;
  const me = useMe({ skipAuthRedirect: true });
  const router = useRouter();
  const [step, setStep] = useState<TStep>("login");
  const openPortal = () => {
    clearPendingInvitation();
    router.replace("/portal/dashboard");
  };
  // Both live here: signing in changes what is shown below, and the request must survive that.
  const signInAndAccept = useSignInAndAccept(token, openPortal);
  const accept = useAcceptInvitation();
  const isJoining = signInAndAccept.isPending || signInAndAccept.isSuccess;

  if (me.isPending) return <InvitationSkeleton />;

  const signedInEmail = isJoining ? undefined : me.data?.user.email;
  const isInvitee = signedInEmail?.toLowerCase() === invitedEmail.toLowerCase();
  const title = !signedInEmail
    ? step === "login"
      ? "Log in to say yes"
      : "Create your login"
    : "Say yes";

  return (
    <>
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="flex size-14 shrink-0 items-center justify-center rounded-md bg-ink text-title-md text-canvas"
        >
          {getInitials(companyName)}
        </span>
        <p className="min-w-0">
          <span className="block text-title-md font-semibold break-words">{companyName}</span>
          <span className="text-body-sm text-muted">wants to send you orders here</span>
        </p>
      </div>
      <h1 className="text-3xl font-bold text-balance">{title}</h1>
      <SmoothResizeWrapper>
        <div className="-m-1 flex flex-col gap-4 p-1">
          {signedInEmail ? (
            isInvitee ? (
              <>
                <p className="text-body-md text-muted">
                  You are logged in as <span className="wrap-anywhere">{signedInEmail}</span>.
                </p>
                <FormError message={accept.isError ? accept.error.message : ""} />
                <BaseButton
                  size="lg"
                  className="w-full"
                  isLoading={accept.isPending || accept.isSuccess}
                  onClick={() => accept.mutate(token, { onSuccess: openPortal })}
                >
                  Accept
                  <ArrowRight aria-hidden="true" />
                </BaseButton>
              </>
            ) : (
              <OtherAccount signedInEmail={signedInEmail} invitedEmail={invitedEmail} />
            )
          ) : step === "new" ? (
            <>
              <LockedEmail email={invitedEmail} />
              <NewPersonForm
                email={invitedEmail}
                onDone={() => setStep("confirm")}
                onBack={() => setStep("login")}
              />
            </>
          ) : step === "confirm" ? (
            <ConfirmEmail email={invitedEmail} onDone={() => setStep("login")} />
          ) : (
            <LoginAndAccept
              email={invitedEmail}
              isJoining={isJoining}
              onSubmit={(password, onError) =>
                signInAndAccept.mutate({ email: invitedEmail, password }, { onError })
              }
              onUnconfirmed={() => setStep("confirm")}
              onCreate={() => setStep("new")}
            />
          )}
        </div>
      </SmoothResizeWrapper>
    </>
  );
}

type TLoginAndAcceptProps = {
  email: string;
  isJoining: boolean;
  onSubmit: (password: string, onError: (error: unknown) => void) => void;
  onUnconfirmed: () => void;
  onCreate: () => void;
};

function LoginAndAccept(props: TLoginAndAcceptProps) {
  const { email, isJoining, onSubmit, onUnconfirmed, onCreate } = props;
  const draft = useDraft({ password: "" });
  const { password } = draft.values;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      draft.setErrors({ password: "Enter your password." });
      return;
    }
    onSubmit(password, (error) => {
      if (isApiError(error) && error.code === "EMAIL_NOT_VERIFIED") return onUnconfirmed();
      draft.setFormError(authErrorMessage(error));
    });
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <LockedEmail email={email} />
      <PasswordField
        label="Password"
        autoComplete="current-password"
        autoFocus
        value={password}
        error={draft.errors.password}
        onChange={(value) => draft.set("password", value)}
      />
      <FormError message={draft.formError} />
      <BaseButton type="submit" size="lg" className="w-full" isLoading={isJoining}>
        Log in and accept
      </BaseButton>
      <div className="flex flex-wrap items-center justify-center text-body-sm text-muted">
        No login yet?
        <BaseButton variant="tertiary" size="sm" className="px-1.5 underline" onClick={onCreate}>
          Create one
        </BaseButton>
      </div>
    </form>
  );
}
