"use client";

import { Copy, MailCheck } from "lucide-react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ConfirmButton } from "../kit/ConfirmButton";
import { PanelHeading } from "../kit/Headings";
import { Panel } from "../kit/Panel";
import { Status } from "../kit/Status";
import { History } from "./History";
import { ScreenHeader } from "./ScreenHeader";

const link = "stockflow.app/invite?token=q7Vb29xKe";
const message = `Hello Mitu, Shakil invited you to work with City Traders in Dhaka. Open this link on your phone and choose a password: ${link}. It works until 1 January.`;

async function copy(text: string, done: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(done);
  } catch {
    toast.error("Not copied", { description: "Select the text and copy it yourself." });
  }
}

export function InvitationPage() {
  return (
    <>
      <ScreenHeader
        icon={MailCheck}
        tone="green"
        trail="Team"
        title="Invitation for Mitu"
        below={
          <>
            <Status tone="progress">Invited</Status>
            <span>Warehouse staff, Dhaka</span>
          </>
        }
        actions={
          <ConfirmButton
            trigger={{ variant: "soft", children: "Make a new link" }}
            title="Make a new link?"
            consequence="The old link stops working at once. The new one works once, for 7 days."
            keepLabel="Keep this link"
            confirmLabel="Make new link"
            onConfirm={() => toast.success("New link ready")}
          />
        }
      />
      <div className="grid items-start gap-6 xl:grid-cols-3">
        <Panel className="xl:col-span-2">
          <PanelHeading
            title="Send this link to Mitu"
            description="Useful when the email does not arrive. It works only for mitu@example.com."
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="flex min-h-12 min-w-0 flex-1 items-center rounded-sm bg-surface-strong px-4 py-2 text-body-md break-all">
              {link}
            </p>
            <BaseButton onClick={() => copy(link, "Link copied")}>
              <Copy aria-hidden="true" />
              Copy link
            </BaseButton>
          </div>
          <div className="flex flex-col gap-4 border-t border-hairline-soft pt-6">
            <h3 className="text-display-md">Or send this message</h3>
            <p className="rounded-md bg-info-soft p-5 text-body-md break-words">{message}</p>
            <div>
              <BaseButton variant="soft" onClick={() => copy(message, "Message copied")}>
                <Copy aria-hidden="true" />
                Copy message
              </BaseButton>
            </div>
          </div>
        </Panel>
        <Panel>
          <PanelHeading title="Where it stands" />
          <History
            steps={[
              { title: "Invited by Shakil", detail: "Today, 9:40" },
              { title: "Email sent", detail: "mitu@example.com" },
              { title: "Waiting for Mitu", detail: "Link works until 1 January", isWaiting: true },
            ]}
          />
        </Panel>
      </div>
    </>
  );
}
