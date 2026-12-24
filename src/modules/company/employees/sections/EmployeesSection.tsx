"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import type { TWarehouse } from "@/modules/company/warehouses/warehouses.types";
import {
  invitationValidDays,
  type TAccess,
  type TInviteValues,
  type TMember,
  type TMemberFilters,
} from "../employees.types";
import {
  useInvitationCommand,
  useInviteMember,
  useMemberCommand,
  useMembers,
  useUpdateMember,
} from "../services/employees.service.hooks";
import { DeactivateEmployeeDialog } from "./DeactivateEmployeeDialog";
import { EmployeeAccessDialog } from "./EmployeeAccessDialog";
import { EmployeesTable } from "./EmployeesTable";
import { InviteEmployeeDialog } from "./InviteEmployeeDialog";

type TEmployeesSectionProps = {
  warehouses: Pick<TWarehouse, "id" | "name">[];
};

const roleFilters: TMemberFilters["role"][] = ["all", "MANAGER", "STAFF", "SR"];
const statusFilters: TMemberFilters["status"][] = [
  "current",
  "ACTIVE",
  "INVITED",
  "INACTIVE",
  "all",
];

function toFilters(searchParams: URLSearchParams): TMemberFilters {
  const role = searchParams.get("role");
  const status = searchParams.get("status");
  return {
    q: searchParams.get("q") ?? "",
    role: roleFilters.find((item) => item === role) ?? "all",
    status: statusFilters.find((item) => item === status) ?? "current",
  };
}

export function EmployeesSection(props: TEmployeesSectionProps) {
  const { warehouses } = props;
  const searchParams = useSearchParams();
  const filters = toFilters(searchParams);
  const membersQuery = useMembers(filters);
  const [isInviting, setIsInviting] = useState(false);
  const [accessTarget, setAccessTarget] = useState<TMember | null>(null);
  const [inactiveTarget, setInactiveTarget] = useState<TMember | null>(null);

  const invite = useInviteMember();
  const update = useUpdateMember(accessTarget?.id ?? "");
  const memberCommand = useMemberCommand();
  const invitationCommand = useInvitationCommand();

  const members = membersQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = membersQuery.data?.pages.at(-1)?.meta?.total ?? members.length;

  const handleInvite = (values: TInviteValues) =>
    invite.mutate(values, {
      onSuccess: () => {
        setIsInviting(false);
        toast.success("Invitation sent", {
          description: `${values.email} has ${invitationValidDays} days to join.`,
        });
      },
      // PLAN_LIMIT_REACHED arrives here with the server's own sentence, for example
      // "Your plan allows 30 users."
      onError: (error) => toast.error(error.message),
    });

  const handleSaveAccess = (member: TMember, access: TAccess) =>
    update.mutate(access, {
      onSuccess: () => {
        setAccessTarget(null);
        toast.success("Access saved", { description: member.name });
      },
      onError: (error) => toast.error(error.message),
    });

  const runMember = (member: TMember, command: "deactivate" | "reactivate") =>
    memberCommand.mutate(
      { id: member.id, command },
      {
        onSuccess: () => {
          setInactiveTarget(null);
          toast.success(
            command === "deactivate" ? "Account is now inactive" : "Account is active again",
            { description: member.name },
          );
        },
        onError: (error) => toast.error(error.message),
      },
    );

  const runInvitation = (member: TMember, command: "resend" | "cancel") => {
    if (!member.invitation) return;
    invitationCommand.mutate(
      { invitationId: member.invitation.id, command },
      {
        onSuccess: () =>
          toast.success(command === "resend" ? "Invitation sent again" : "Invitation cancelled", {
            description: member.email,
          }),
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search employees"
            placeholder="Search by name or email"
            defaultValue={filters.q}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="xl:w-48">
          <Select
            aria-label="Filter by role"
            value={filters.role}
            onChange={(event) => setUrlParam("role", event.target.value, "all")}
          >
            <option value="all">All roles</option>
            <option value="MANAGER">Managers</option>
            <option value="STAFF">Staff</option>
            <option value="SR">Sales reps (SR)</option>
          </Select>
        </div>
        <div className="xl:w-48">
          <Select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(event) => setUrlParam("status", event.target.value, "current")}
          >
            <option value="current">Active and invited</option>
            <option value="ACTIVE">Active</option>
            <option value="INVITED">Invited</option>
            <option value="INACTIVE">Inactive</option>
            <option value="all">Everyone</option>
          </Select>
        </div>
        <Button onClick={() => setIsInviting(true)}>
          <Plus aria-hidden="true" />
          Invite employee
        </Button>
      </div>

      {membersQuery.isPending ? (
        <Skeleton className="h-96 w-full" />
      ) : membersQuery.isError ? (
        <ErrorState message={membersQuery.error.message} onRetry={() => membersQuery.refetch()} />
      ) : (
        <>
          <p className="text-body-sm text-muted" aria-live="polite">
            Showing {members.length} of {total} people
          </p>
          <div className="rounded-md border border-hairline bg-canvas">
            {members.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="No employees match your filters"
                description="Try a different search or clear the filters."
                action={
                  <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                    Clear filters
                  </Button>
                }
              />
            ) : (
              <EmployeesTable
                employees={members}
                onEditAccess={setAccessTarget}
                onResend={(member) => runInvitation(member, "resend")}
                onCancelInvitation={(member) => runInvitation(member, "cancel")}
                onMakeInactive={setInactiveTarget}
                onMakeActive={(member) => runMember(member, "reactivate")}
              />
            )}
            <InfiniteScrollFooter
              shown={members.length}
              total={total}
              onLoadMore={() => {
                if (!membersQuery.isFetchingNextPage) void membersQuery.fetchNextPage();
              }}
            />
          </div>
        </>
      )}

      <InviteEmployeeDialog
        open={isInviting}
        warehouses={warehouses}
        existingEmails={members.map((member) => member.email)}
        isSaving={invite.isPending}
        onInvite={handleInvite}
        onClose={() => setIsInviting(false)}
      />
      <EmployeeAccessDialog
        employee={accessTarget}
        warehouses={warehouses}
        isSaving={update.isPending}
        onSave={handleSaveAccess}
        onClose={() => setAccessTarget(null)}
      />
      <DeactivateEmployeeDialog
        employee={inactiveTarget}
        isSaving={memberCommand.isPending}
        onCancel={() => setInactiveTarget(null)}
        onConfirm={(member) => runMember(member, "deactivate")}
      />
    </div>
  );
}
