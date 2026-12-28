"use client";

import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { PeopleMarks } from "../../art/PeopleMarks";
import { describeSubscription, getPlanName, statusLabels } from "../company-labels";
import type { TCompany } from "../companies.types";
import { CompanyHouse } from "./CompanyHouse";

type TCompanyDetailDrawerProps = {
  company?: TCompany;
  onClose: () => void;
  onChangeStatus: (company: TCompany) => void;
};

export function CompanyDetailDrawer(props: TCompanyDetailDrawerProps) {
  const { company, onClose, onChangeStatus } = props;
  if (!company) return null;
  const { warehousesUsed, warehousesLimit, usersUsed, usersLimit, status } = company;

  return (
    <Drawer
      open
      onOpenChange={(open) => !open && onClose()}
      initialPageId="company"
      className="sm:max-w-115"
    >
      <Drawer.Page
        id="company"
        title={company.name}
        description={`On StockFlow since ${monthFormat.format(new Date(company.createdAt))}`}
      >
        <Drawer.Body className="gap-0 sm:px-7">
          <CompanyHouse
            warehouses={warehousesUsed}
            limit={warehousesLimit}
            suspended={status === "SUSPENDED"}
            className="h-auto w-70 max-w-full self-center"
          />
          <p className="mt-2 text-center text-caption-sm leading-4.5 text-muted">
            {warehousesUsed} of {warehousesLimit} warehouses in use
          </p>
          <PeopleMarks used={usersUsed} total={usersLimit} className="mt-4.5 mb-1.5 *:size-4.5" />
          <p className="text-caption-sm leading-4.5 text-muted">
            {usersUsed} of {usersLimit} people
          </p>
          <Facts company={company} />
          <div className="mt-auto pt-6">
            <StatusBox company={company} onChangeStatus={onChangeStatus} />
          </div>
        </Drawer.Body>
      </Drawer.Page>
    </Drawer>
  );
}

function Facts(props: { company: TCompany }) {
  const { company } = props;
  const { owner, plan, subscriptionStatus, trialEndsAt, status } = company;
  const isTrial = subscriptionStatus === "TRIAL";
  const note = isTrial ? "" : describeSubscription(company);
  const facts = [
    { label: "Owner", value: owner.name },
    { label: "Email", value: owner.email },
    { label: "Plan", value: plan || isTrial ? getPlanName(company) : note },
    // Only what the record says: a payment problem of a paid plan, or the day the trial ends.
    ...(plan && note ? [{ label: "Subscription", value: note }] : []),
    ...(isTrial && trialEndsAt
      ? [{ label: "Trial ends", value: dayFormat.format(new Date(trialEndsAt)) }]
      : []),
    { label: "Status", value: statusLabels[status] },
  ];

  return (
    <dl className="mt-4">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="flex items-center justify-between gap-3 border-t border-hairline-soft py-2.5"
        >
          <dt className="text-caption-sm leading-4.5 text-muted">{fact.label}</dt>
          <dd className="min-w-0 text-right text-body-sm font-semibold break-words">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type TStatusBoxProps = {
  company: TCompany;
  onChangeStatus: (company: TCompany) => void;
};

// What the button does, said above it.
function StatusBox(props: TStatusBoxProps) {
  const { company, onChangeStatus } = props;
  const isSuspended = company.status === "SUSPENDED";

  return (
    <div className="rounded-md bg-primary-soft p-4">
      <p className="text-body-sm font-semibold">
        {isSuspended ? "Their sign-in is stopped" : "Suspending stops their sign-in"}
      </p>
      <p className="text-caption-sm leading-4.5 text-muted">
        {isSuspended
          ? "Their records are kept. Let them in and they carry on where they stopped."
          : "Their records are kept. You can let them in again any time."}
      </p>
      <div className="mt-3 flex justify-end">
        <BaseButton
          className="h-9.5 px-5 text-body-sm font-semibold"
          onClick={() => onChangeStatus(company)}
        >
          {isSuspended ? "Let them in again" : "Suspend company"}
        </BaseButton>
      </div>
    </div>
  );
}

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});
