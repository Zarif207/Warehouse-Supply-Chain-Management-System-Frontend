"use client";

import { UserPlus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { useListParams } from "@/components/data-table/useListParams";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { setUrlParams } from "@/lib/urlFilters";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { isApiError } from "@/lib/apiError";
import type { TInvitedMember, TMember } from "./employees.types";
import { MemberAccessDrawer } from "./sections/MemberAccessDrawer";
import { MemberList, MemberListSkeleton } from "./sections/MemberList";
import { MemberProfile, MemberProfileSkeleton } from "./sections/MemberProfile";
import { TeamModal, type TTeamModal } from "./sections/TeamModal";
import { InviteFirst } from "./sections/InviteFirst";
import { useMembers, useResendInvitation } from "./services/employees.service.hooks";

type TEmployeesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function EmployeesHomeLayout(props: TEmployeesHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<TeamSkeleton />}>
        <TeamContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function TeamContent(props: TEmployeesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role, activeCompany } = useWorkspaceSession();
  const isOwner = role === "owner";
  const base = `/workspace/${companySlug}`;
  const list = useListParams(["member"]);
  const members = useMembers({ q: list.search, role: "all", status: "all" }, role !== "staff");
  const resend = useResendInvitation();
  const [accessMember, setAccessMember] = useState<TMember | null>(null);
  const [invited, setInvited] = useState<TInvitedMember | null>(null);
  const [modal, setModal] = useState<TTeamModal>(null);
  // Screen 6.2 sends the owner here with the role and warehouse already chosen.
  const searchParams = useSearchParams();
  const invite = searchParams.get("invite");
  const linkedModal: TTeamModal =
    isOwner && invite
      ? {
          kind: "invite",
          role: invite === "MANAGER" ? "MANAGER" : "STAFF",
          warehouseId: searchParams.get("warehouse") ?? undefined,
        }
      : null;

  // The owner manages the team; a manager only reads it (PRD, roles and permissions).
  if (role === "staff") {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  const rows = members.data?.pages.flatMap((page) => page.data) ?? [];
  const chosen = rows.find((member) => member.id === list.values.member);
  const isOnlyOwner = !list.search && rows.length === 1 && rows[0].role === "OWNER";
  // A wide screen always shows somebody; a phone only after a tap.
  const shown = chosen ?? rows.find((member) => member.role !== "OWNER") ?? rows[0];

  // With only the owner in the team, the panel explains who to invite, also on a phone.
  const showsInviteFirst = isOwner && isOnlyOwner && !chosen;

  const openInvite = () => {
    setInvited(null);
    setModal({ kind: "invite" });
  };

  const closeModal = () => {
    setModal(null);
    setUrlParams({ invite: "", warehouse: "" });
  };

  const sendNewLink = (member: TMember) => {
    const invitationId = member.invitation?.id;
    if (!invitationId) return;
    setInvited(null);
    setModal({ kind: "link", invitationId, name: member.name, email: member.email });
    resend.mutate(invitationId, {
      onSuccess: setInvited,
      // The person has joined meanwhile: the message is shown and the list is read again.
      onError: (error) => {
        if (isApiError(error) && error.kind === "conflict") closeModal();
      },
    });
  };

  return (
    <>
      <PageHeader
        title="Team"
        actions={
          isOwner ? (
            <BaseButton onClick={openInvite}>
              <UserPlus aria-hidden="true" />
              Invite someone
            </BaseButton>
          ) : undefined
        }
      />
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        <Panel
          className={cn(
            "lg:block lg:shrink-0",
            members.isError ? "flex-1" : "lg:w-96",
            chosen && "hidden",
          )}
        >
          <MemberList
            query={members}
            rows={rows}
            search={list.search}
            selectedId={(chosen ?? shown)?.id}
            onSearch={(word) => list.set("search", word)}
            onSelect={(id) => list.set("member", id)}
            onClear={list.clear}
            deniedHref={`${base}/purchase-orders`}
          />
        </Panel>
        <ShowIf condition={!members.isError}>
          <Panel
            className={cn("min-w-0 flex-1", !chosen && !showsInviteFirst && "hidden lg:block")}
          >
            {members.isPending ? (
              <MemberProfileSkeleton />
            ) : showsInviteFirst ? (
              <InviteFirst onInvite={openInvite} />
            ) : shown ? (
              <MemberProfile
                member={shown}
                onBack={() => list.set("member", "")}
                onAccess={isOwner ? () => setAccessMember(shown) : undefined}
                onSendNewLink={isOwner && shown.invitation ? () => sendNewLink(shown) : undefined}
              />
            ) : (
              <p className="p-8 text-body-sm text-muted">Choose a person to see the details.</p>
            )}
          </Panel>
        </ShowIf>
      </div>
      {accessMember && (
        <MemberAccessDrawer member={accessMember} onClose={() => setAccessMember(null)} />
      )}
      <TeamModal
        modal={modal ?? linkedModal}
        base={base}
        companyName={activeCompany.name}
        invited={invited}
        isMakingLink={resend.isPending}
        onInvited={setInvited}
        onRetryLink={(invitationId) => resend.mutate(invitationId, { onSuccess: setInvited })}
        onClose={closeModal}
      />
    </>
  );
}

function TeamSkeleton() {
  return (
    <>
      <PageHeader title="Team" />
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        <Panel className="lg:w-96 lg:shrink-0">
          <MemberListSkeleton />
        </Panel>
        <Panel className="hidden min-w-0 flex-1 lg:block">
          <MemberProfileSkeleton />
        </Panel>
      </div>
    </>
  );
}
