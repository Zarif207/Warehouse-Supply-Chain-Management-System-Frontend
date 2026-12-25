"use client";

import { Send } from "lucide-react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { Skeleton } from "@/components/ui/skeleton";
import type { TMember } from "../../demo.data";
import { useDemoLoading } from "../../useDemoLoading";

export function ResendButton(props: { member: TMember }) {
  const { member } = props;
  return (
    <MultipageModal>
      <Trigger />
      <MultipageModal.Page
        id="link"
        title={`New link for ${member.name}`}
        description="It works for 7 days. The old link stops now."
      >
        <InvitationLink />
      </MultipageModal.Page>
    </MultipageModal>
  );
}

function Trigger() {
  const { open } = useMultipageModalSelector();
  return (
    <BaseButton variant="soft" size="sm" onClick={() => open("link")}>
      <Send aria-hidden="true" />
      Resend
    </BaseButton>
  );
}

function InvitationLink() {
  const isLoading = useDemoLoading();
  const { close } = useMultipageModalSelector();
  const link = "stockflow.app/invitation?token=8f2a-41c9";

  return (
    <>
      <MultipageModal.Body>
        <CustomSuspense isLoading={isLoading} fallback={<Skeleton className="h-14 rounded-md" />}>
          <p className="min-h-14 rounded-md bg-surface-strong p-4 text-body-md break-all">{link}</p>
        </CustomSuspense>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="soft" onClick={close}>
          Close
        </BaseButton>
        <BaseButton
          disabled={isLoading}
          onClick={async () => {
            await navigator.clipboard.writeText(link);
            toast.success("Link copied");
          }}
        >
          Copy link
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
