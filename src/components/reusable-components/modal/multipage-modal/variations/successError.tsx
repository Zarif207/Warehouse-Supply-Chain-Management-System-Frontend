"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { BaseImage } from "@/components/reusable-components/images/BaseImage";
import { MultipageModal } from "../MultipageModal";
import {
  useMultipageModalPayload,
  useMultipageModalSelector,
} from "../provider/MultipageModalContext";
import { ErrorIcon } from "./assets/ErrorIcon";
import successGif from "./assets/success.gif";

export const MODAL_KEYS = { success: "success", error: "error" } as const;

export type TModalResultPayload = {
  title?: string;
  message?: string;
  // Replaces the default buttons, for example "Add another" next to "Close".
  actions?: ReactNode;
  artwork?: ReactNode;
};

// Shared last pages for any flow. Call it as a function inside <MultipageModal>, then from a
// mutation: goTo(MODAL_KEYS.success, { title, message }) or goTo(MODAL_KEYS.error, { message }).
export function successErrorModalPages(options?: { size?: "sm" | "md" | "lg" | "xl" }) {
  return (
    <>
      <MultipageModal.Page
        id={MODAL_KEYS.success}
        title="Done"
        size={options?.size}
        hideHeader
        isFinal
      >
        <SuccessPage />
      </MultipageModal.Page>
      <MultipageModal.Page
        id={MODAL_KEYS.error}
        title="Something went wrong"
        size={options?.size}
        hideHeader
      >
        <ErrorPage />
      </MultipageModal.Page>
    </>
  );
}

function SuccessPage() {
  const { close } = useMultipageModalSelector();
  const payload = useMultipageModalPayload<TModalResultPayload>(MODAL_KEYS.success);

  return (
    <ResultPage
      icon={<SuccessIcon />}
      title={payload?.title ?? "Done"}
      message={payload?.message ?? "Your changes are saved."}
      artwork={payload?.artwork}
      actions={
        payload?.actions ?? (
          <BaseButton variant="soft" onClick={close}>
            Close
          </BaseButton>
        )
      }
    />
  );
}

// The picture plays once. People who ask for less motion get the finished mark.
function SuccessIcon() {
  return (
    <>
      <BaseImage
        src={successGif}
        alt=""
        sizes="112px"
        unoptimized
        className="size-28 rounded-full bg-canvas motion-reduce:hidden"
      />
      <span className="hidden size-28 items-center justify-center rounded-full bg-success text-canvas motion-reduce:flex">
        <Check className="size-14" aria-hidden="true" />
      </span>
    </>
  );
}

// Back returns to the step that failed, with everything the user typed still there.
function ErrorPage() {
  const { canGoBack, close, goBack } = useMultipageModalSelector();
  const payload = useMultipageModalPayload<TModalResultPayload>(MODAL_KEYS.error);
  const defaultActions = (
    <>
      <BaseButton variant="soft" onClick={close}>
        Close
      </BaseButton>
      {canGoBack ? <BaseButton onClick={goBack}>Go back and fix</BaseButton> : null}
    </>
  );

  return (
    <ResultPage
      icon={<ErrorIcon className="size-28 text-error-strong" />}
      title={payload?.title ?? "That did not work"}
      message={payload?.message ?? "Nothing was saved. Please try again."}
      artwork={payload?.artwork}
      actions={payload?.actions ?? defaultActions}
    />
  );
}

type TResultPageProps = {
  icon: ReactNode;
  title: string;
  message: string;
  actions: ReactNode;
  artwork?: ReactNode;
};

function ResultPage(props: TResultPageProps) {
  const { icon, title, message, actions, artwork } = props;
  return (
    <div className="flex flex-col items-center gap-8 px-6 py-10 text-center sm:px-10">
      {icon}
      <div role="status" className="flex flex-col gap-2">
        <p className="text-display-xl text-balance">{title}</p>
        <p className="text-body-md text-pretty text-muted">{message}</p>
      </div>
      {artwork ? <div className="flex w-full justify-center">{artwork}</div> : null}
      <div className="flex w-full flex-col-reverse gap-3 sm:flex-row sm:justify-end">{actions}</div>
    </div>
  );
}
