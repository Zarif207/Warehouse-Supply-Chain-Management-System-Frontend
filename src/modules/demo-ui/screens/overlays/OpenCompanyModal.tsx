"use client";

import { useId } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Skeleton } from "@/components/ui/skeleton";
import { warehouses } from "../../demo.data";
import { Choice } from "../../kit/Choice";
import { useDemoLoading } from "../../useDemoLoading";
import { FormStep } from "./FormStep";

export function OpenCompanyButton(props: { company: string; isPrimary: boolean }) {
  const { company, isPrimary } = props;
  return (
    <MultipageModal>
      <Trigger company={company} isPrimary={isPrimary} />
      <MultipageModal.Page id="warehouse" title={`Open ${company}`}>
        <WarehousePicker company={company} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function Trigger(props: { company: string; isPrimary: boolean }) {
  const { company, isPrimary } = props;
  const { open } = useMultipageModalSelector();
  return (
    <BaseButton
      variant={isPrimary ? "primary" : "soft"}
      aria-label={`Open ${company}`}
      onClick={() => open("warehouse")}
    >
      Open
    </BaseButton>
  );
}

function WarehousePicker(props: { company: string }) {
  const isLoading = useDemoLoading();
  const group = useId();

  return (
    <FormStep
      next={MODAL_KEYS.success}
      label="Continue"
      isDisabled={isLoading}
      done={{
        title: `You are in ${props.company}`,
        message: "3 orders are waiting for you today.",
      }}
    >
      <CustomSuspense
        isLoading={isLoading}
        fallback={
          <div className="flex flex-col gap-3">
            <Skeleton className="h-18" />
            <Skeleton className="h-18" />
          </div>
        }
      >
        <div className="flex flex-col gap-3" role="radiogroup" aria-label="Warehouse">
          {warehouses.map((warehouse, index) => (
            <Choice
              key={warehouse.name}
              isBoxed
              type="radio"
              name={group}
              defaultChecked={index === 0}
              label={warehouse.name}
              detail={warehouse.detail}
            />
          ))}
        </div>
      </CustomSuspense>
    </FormStep>
  );
}
