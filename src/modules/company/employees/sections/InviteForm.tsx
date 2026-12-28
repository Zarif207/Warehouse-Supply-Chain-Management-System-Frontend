"use client";

import { Avatar } from "@/components/Avatar";
import { Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { FieldRow, FormError, TextField } from "@/components/form/FormField";
import { SwitchRow } from "@/components/form/SwitchRow";
import { useDirtyGuard, useDraft } from "@/components/form/useDraft";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { isNumberAtLeast, isEmail } from "@/lib/validation";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import type { TGrantableRole, TInvitedMember } from "../employees.types";
import { useInviteMember } from "../services/employees.service.hooks";

type TInviteFormProps = {
  base: string;
  role?: TGrantableRole;
  warehouseId?: string;
  onInvited: (member: TInvitedMember) => void;
};

const roles: { value: TGrantableRole; title: string; description: string }[] = [
  {
    value: "MANAGER",
    title: "Manager",
    description: "Runs a warehouse: orders, stock and confirmation",
  },
  {
    value: "STAFF",
    title: "Warehouse staff",
    description: "Receives, picks, packs, delivers and enters orders",
  },
];

export function InviteForm(props: TInviteFormProps) {
  const { base, role = "STAFF", warehouseId, onInvited } = props;
  const modal = useMultipageModalSelector();
  const warehouses = useWarehouses();
  const invite = useInviteMember();
  const form = useDraft({
    name: "",
    email: "",
    role,
    warehouseIds: warehouseId ? [warehouseId] : ([] as string[]),
    canApprovePo: false,
    limit: "",
  });
  const [isTouched, setTouched] = useState(false);
  useDirtyGuard(form.isDirty, modal.setDirty);

  const { values } = form;
  const list = warehouses.data ?? [];
  // The only warehouse is chosen for the person.
  const chosenIds =
    !isTouched && values.warehouseIds.length === 0 && list.length === 1
      ? [list[0].id]
      : values.warehouseIds;
  const isManager = values.role === "MANAGER";

  const toggle = (id: string, isChosen: boolean) => {
    setTouched(true);
    form.set(
      "warehouseIds",
      isChosen ? [...chosenIds, id] : chosenIds.filter((item) => item !== id),
    );
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const approves = isManager && values.canApprovePo;
    const errors: Record<string, string> = {};
    if (!name) errors.name = "Enter their name.";
    if (!isEmail(email)) errors.email = "Enter a valid email.";
    if (chosenIds.length === 0) errors.warehouseIds = "Choose at least one warehouse.";
    if (approves && !isNumberAtLeast(values.limit, 1)) {
      errors.approvalLimitAmount = "Enter the highest amount they can approve.";
    }
    form.setErrors(errors);
    if (Object.keys(errors).length > 0) return;
    invite.mutate(
      {
        name,
        email,
        role: values.role,
        warehouseIds: chosenIds,
        canApprovePo: approves,
        approvalLimitAmount: approves ? Number(values.limit).toFixed(2) : null,
      },
      {
        onSuccess: (member) => {
          onInvited(member);
          modal.open("link");
        },
        // A person who is already in the team is said under Email.
        onError: (error) => form.fail(error, "email"),
      },
    );
  };

  return (
    <form onSubmit={submit} noValidate>
      <MultipageModal.Body>
        <div className="flex items-center gap-3 rounded-md bg-primary-soft p-4">
          <Avatar name={values.name || "New member"} className="size-12" />
          <div>
            <p className="text-title-sm">{values.name || "New member"}</p>
            <p className="text-body-sm text-muted">{values.email || "Invite to your team"}</p>
          </div>
        </div>
        <FormError message={form.formError} />
        <FieldRow>
          <TextField
            placeholder="Rahim Uddin"
            label="Name"
            value={values.name}
            error={form.errors.name}
            onChange={(value) => form.set("name", value)}
            autoComplete="off"
          />
          <TextField
            placeholder="name@company.com"
            label="Email"
            type="email"
            icon={Mail}
            value={values.email}
            error={form.errors.email}
            onChange={(value) => form.set("email", value)}
            autoComplete="off"
          />
        </FieldRow>

        <fieldset className="flex flex-col gap-2">
          <legend className="pb-2 text-label font-semibold">Role</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {roles.map((item) => (
              <ChoiceCard
                key={item.value}
                type="radio"
                name="role"
                title={item.title}
                description={item.description}
                isChosen={values.role === item.value}
                onChoose={() => form.set("role", item.value)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="pb-2 text-label font-semibold">
            Works in <span className="font-normal text-muted">at least one</span>
          </legend>
          {warehouses.isPending ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Skeleton className="h-15" />
              <Skeleton className="h-15" />
            </div>
          ) : warehouses.isError ? (
            <p role="alert" className="text-body-sm text-error-strong">
              We could not read the warehouses.{" "}
              <button type="button" className="underline" onClick={() => warehouses.refetch()}>
                Try again
              </button>
            </p>
          ) : list.length === 0 ? (
            <p className="text-body-sm text-muted">
              <Link href={`${base}/warehouses`} className="underline">
                Add a warehouse
              </Link>{" "}
              first.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((warehouse) => (
                <ChoiceCard
                  key={warehouse.id}
                  type="checkbox"
                  name="warehouse"
                  title={warehouse.name}
                  isChosen={chosenIds.includes(warehouse.id)}
                  onChoose={(isChosen) => toggle(warehouse.id, isChosen)}
                  end={
                    <span className="rounded-sm bg-surface-strong px-2.5 py-1 text-caption-sm">
                      {warehouse.code}
                    </span>
                  }
                />
              ))}
            </div>
          )}
          {form.errors.warehouseIds ? (
            <p role="alert" className="text-body-sm text-error-strong">
              {form.errors.warehouseIds}
            </p>
          ) : null}
        </fieldset>

        <SmoothResizeWrapper>
          <ShowIf condition={isManager}>
            <div className="flex flex-col gap-4 rounded-md bg-surface-soft p-4">
              <SwitchRow
                label="Can approve purchase orders"
                explanation="Only managers can"
                isOn={values.canApprovePo}
                onChange={(isOn) => form.set("canApprovePo", isOn)}
              />
              <ShowIf condition={values.canApprovePo}>
                <TextField
                  placeholder="50000"
                  label="Up to"
                  unit="BDT"
                  inputMode="decimal"
                  hint="Above this amount the order comes to you"
                  value={values.limit}
                  error={form.errors.approvalLimitAmount}
                  onChange={(value) => form.set("limit", value)}
                />
              </ShowIf>
            </div>
          </ShowIf>
        </SmoothResizeWrapper>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={modal.requestClose}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={invite.isPending}>
          <Send aria-hidden="true" />
          Send invitation
        </BaseButton>
      </MultipageModal.Footer>
    </form>
  );
}
