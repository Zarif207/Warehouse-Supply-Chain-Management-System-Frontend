"use client";

import { CircleCheck, Link2Off, Mail, MailCheck } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { FormError, TextField } from "@/components/form/FormField";
import { useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { isApiError } from "@/lib/apiError";
import { authErrorMessage } from "../../auth-errors";
import { readEmail, rememberEmail } from "../../pending-email";
import { useSendVerificationEmail } from "../../services/auth.service.hooks";
import { useCountdown } from "../../useCountdown";
import { inboxOf } from "../inbox";

const WAIT_SECONDS = 60;
const neverChanges = () => () => {};

// Screen 2.2. The link in the email comes back with `verified=1`, and with `error` when it is old.
export function VerifyEmailSection() {
  const search = useSearchParams();
  // `null` until the browser has been asked.
  const email = useSyncExternalStore(neverChanges, readEmail, () => null);

  if (search.has("error")) {
    return (
      <Card
        icon={Link2Off}
        title="This link no longer works"
        line="It was used already or is too old. Ask for a new one."
      >
        <SendForm startEmail={email ?? ""} />
      </Card>
    );
  }
  if (search.has("verified")) {
    return (
      <Card icon={CircleCheck} title="Your email is confirmed" line="You can log in now.">
        <Button asChild size="lg" className="w-full">
          <Link href="/login">Log in</Link>
        </Button>
      </Card>
    );
  }
  if (email === null) return <VerifySkeleton />;
  if (email === "") {
    return (
      <Card icon={Mail} title="Confirm it is you" line="Type your email and we send the link.">
        <SendForm startEmail="" />
      </Card>
    );
  }
  return <Waiting email={email} />;
}

function Waiting(props: { email: string }) {
  const { email } = props;
  const router = useRouter();
  const send = useSendVerificationEmail();
  const wait = useCountdown(WAIT_SECONDS);
  const [message, setMessage] = useState("");

  const sendAgain = () => {
    setMessage("");
    send.mutate(email, {
      onSuccess: () => wait.restart(),
      onError: (error) => {
        setMessage(authErrorMessage(error));
        if (isApiError(error) && error.kind === "rate-limited") wait.restart();
      },
    });
  };

  return (
    <Card icon={Mail} title="Confirm it is you" line="Open the link we sent to">
      <div className="mx-auto flex max-w-full items-center gap-3 rounded-full border border-hairline py-2 pr-2 pl-5">
        <span className="min-w-0 truncate text-body-md font-semibold">{email}</span>
        <BaseButton
          variant="soft"
          size="sm"
          onClick={() => {
            rememberEmail("");
            router.push("/register-company");
          }}
        >
          Change
        </BaseButton>
      </div>
      <Button asChild size="lg" className="w-full">
        <a href={inboxOf(email)} target="_blank" rel="noreferrer">
          Open my email
        </a>
      </Button>
      <SmoothResizeWrapper>
        <div className="flex flex-col gap-3 border-t border-hairline-soft pt-4">
          <div className="flex items-center justify-between gap-3 text-body-sm text-muted">
            <span>Nothing yet?</span>
            {wait.left > 0 ? (
              <span className="tabular-nums">
                Send again in {Math.floor(wait.left / 60)}:{String(wait.left % 60).padStart(2, "0")}
              </span>
            ) : (
              <BaseButton
                variant="tertiary"
                size="sm"
                isLoading={send.isPending}
                onClick={sendAgain}
              >
                Send again
              </BaseButton>
            )}
          </div>
          <FormError message={message} />
        </div>
      </SmoothResizeWrapper>
    </Card>
  );
}

function SendForm(props: { startEmail: string }) {
  const { startEmail } = props;
  const send = useSendVerificationEmail();
  const draft = useDraft({ email: startEmail });
  const { email } = draft.values;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = email.trim();
    if (!address) {
      draft.setErrors({ email: "Enter your email." });
      return;
    }
    send.mutate(address, {
      onSuccess: () => rememberEmail(address),
      onError: (error) => draft.setFormError(authErrorMessage(error)),
    });
  };

  if (send.isSuccess) {
    return (
      <p
        role="status"
        className="flex items-start gap-3 rounded-md bg-success-soft px-4 py-3 text-body-sm text-success"
      >
        <MailCheck className="size-5 shrink-0" aria-hidden="true" />
        If {email.trim()} has an account that waits to be confirmed, the link is on its way.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4 text-left">
      <TextField
        label="Email"
        type="email"
        icon={Mail}
        autoComplete="email"
        value={email}
        error={draft.errors.email}
        onChange={(value) => draft.set("email", value)}
      />
      <FormError message={draft.formError} />
      <BaseButton type="submit" size="lg" className="w-full" isLoading={send.isPending}>
        Send the link
      </BaseButton>
    </form>
  );
}

type TCardProps = {
  icon: typeof Mail;
  title: string;
  line: string;
  children: ReactNode;
};

function Card(props: TCardProps) {
  const { icon: Icon, title, line, children } = props;

  return (
    <div className="flex flex-col gap-5 text-center">
      <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-picture-pink text-primary">
        <Icon className="size-8" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-balance">{title}</h1>
        <p className="text-body-md text-muted">{line}</p>
      </div>
      {children}
    </div>
  );
}

export function VerifySkeleton() {
  return (
    <div className="flex flex-col items-center gap-5" aria-busy="true" aria-label="Loading">
      <Skeleton className="size-20 rounded-full" />
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-14 w-full rounded-full" />
    </div>
  );
}
