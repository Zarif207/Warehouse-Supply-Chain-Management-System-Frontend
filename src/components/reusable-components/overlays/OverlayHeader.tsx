import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CloseButton } from "@/components/reusable-components/buttons/CloseButton";
import { cn } from "@/lib/cn";

type TOverlayHeaderProps = {
  title: string;
  description?: string;
  // Keeps only the title, for screen readers. For a page with its own headline, such as success.
  isHidden?: boolean;
  // Set when there is a step to return to.
  onBack?: () => void;
  // After a step change the focus moves to the new title, so it is read out.
  focusTitle: boolean;
};

// The one header of every modal and drawer: Back, a bold title, one muted line and Close.
export function OverlayHeader(props: TOverlayHeaderProps) {
  const { title, description, isHidden = false, onBack, focusTitle } = props;
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Render the header with a `key` for each step, so this runs once per step.
  useEffect(() => {
    if (focusTitle) titleRef.current?.focus();
  }, [focusTitle]);

  return (
    <header
      className={cn(
        "flex shrink-0 flex-wrap items-center gap-x-4 gap-y-3 border-b border-hairline-soft py-5 pr-16 pl-6 sm:pl-8",
        isHidden && "sr-only",
      )}
    >
      {onBack && !isHidden ? (
        <BaseButton variant="soft" size="sm" onClick={onBack}>
          <ArrowLeft aria-hidden="true" />
          Back
        </BaseButton>
      ) : null}
      {/* On a phone the title takes its own line under Back. */}
      <div className={cn("flex min-w-0 flex-1 flex-col gap-0.5", onBack && "max-sm:basis-full")}>
        <DialogPrimitive.Title
          ref={titleRef}
          tabIndex={-1}
          className="text-display-lg break-words outline-none"
        >
          {title}
        </DialogPrimitive.Title>
        {description ? (
          <DialogPrimitive.Description className="text-body-md text-muted">
            {description}
          </DialogPrimitive.Description>
        ) : null}
      </div>
    </header>
  );
}

// Rendered after the page, so the focus starts in the form and not on Close.
export function OverlayClose() {
  return (
    <DialogPrimitive.Close asChild>
      <CloseButton className="absolute top-5 right-5" />
    </DialogPrimitive.Close>
  );
}
