"use client";

import { Check } from "lucide-react";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/cn";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";

const steps = ["Company", "Warehouse", "Team"];

type TSetupHeaderProps = {
  // 0 for the first step.
  at: number;
  userName: string;
};

// The slim header of the setup pages: the steps and "Log out", no company menu yet.
export function SetupHeader(props: TSetupHeaderProps) {
  const { at, userName } = props;
  const signOut = useSignOut();

  return (
    <header className="flex h-19 shrink-0 items-center justify-between gap-4 border-b border-hairline bg-canvas px-4 sm:px-10">
      <Logo />
      <ol className="hidden max-w-2xl flex-1 items-center gap-3 md:flex">
        {steps.map((step, index) => (
          <li
            key={step}
            aria-current={index === at ? "step" : undefined}
            className={cn("flex items-center gap-3", index > 0 && "flex-1")}
          >
            {index > 0 ? (
              <span className={cn("h-px flex-1", index <= at ? "bg-ink" : "bg-hairline")} />
            ) : null}
            <span
              className={cn(
                "flex size-7 items-center justify-center rounded-full text-micro",
                index < at && "bg-ink text-canvas",
                index === at && "bg-primary text-on-primary",
                index > at && "border border-border-strong text-muted",
              )}
            >
              {index < at ? <Check className="size-3.5" aria-label="Done" /> : index + 1}
            </span>
            <span className={cn("text-body-sm", index === at ? "font-semibold" : "text-muted")}>
              {step}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-label text-muted md:hidden">
        Step {at + 1} of {steps.length}
      </p>
      <button
        type="button"
        onClick={() => signOut.mutate()}
        className="flex cursor-pointer items-center gap-2.5 rounded-full text-body-sm font-medium text-muted hover:text-ink"
      >
        <span
          className="hidden size-9 items-center justify-center rounded-full bg-primary-soft text-micro text-primary-text sm:flex"
          aria-hidden="true"
        >
          {getInitials(userName)}
        </span>
        Log out
      </button>
    </header>
  );
}
