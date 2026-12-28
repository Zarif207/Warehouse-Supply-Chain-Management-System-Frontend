"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import type { TPlatformSettings } from "../../plans/plans.types";
import {
  usePlatformSettings,
  useUpdatePlatformSettings,
} from "../../plans/services/plans.service.hooks";

export function SettingsCard() {
  const settings = usePlatformSettings();
  const data = settings.data;
  return (
    <Panel className="border-0 p-5 shadow-card">
      <h2 className="mb-3.5 text-lg font-semibold">Settings for all companies</h2>
      {data ? (
        <SettingsForm key={`${data.aiDailyTypedLimit}-${data.trialDays}`} settings={data} />
      ) : settings.isError ? (
        <ErrorState error={settings.error} onRetry={() => settings.refetch()} />
      ) : (
        <SettingsSkeleton />
      )}
    </Panel>
  );
}

function SettingsForm(props: { settings: TPlatformSettings }) {
  const { settings } = props;
  const [days, setDays] = useState(String(settings.trialDays));
  const [limit, setLimit] = useState(String(settings.aiDailyTypedLimit));
  const [error, setError] = useState("");
  const update = useUpdatePlatformSettings();

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trialDays = Number(days);
    const aiDailyTypedLimit = Number(limit);
    if (![trialDays, aiDailyTypedLimit].every((value) => Number.isInteger(value) && value >= 1)) {
      setError("Enter whole numbers of at least one.");
      return;
    }
    setError("");
    update.mutate(
      { trialDays, aiDailyTypedLimit },
      {
        onSuccess: () => toast.success("Settings saved"),
        onError: (failure) => setError(failure.message),
      },
    );
  }

  return (
    <form noValidate onSubmit={save}>
      <SettingField
        id="trial-length"
        label="Trial length in days"
        help="Applies to new companies"
        value={days}
        onChange={setDays}
      />
      <SettingField
        id="assistant-limit"
        label="Typed questions per company each day"
        help="The assistant stops at this number"
        value={limit}
        onChange={setLimit}
      />
      <SmoothResizeWrapper>
        <ShowIf condition={Boolean(error)}>
          <p role="alert" className="pt-2 text-body-sm text-error-strong">
            {error}
          </p>
        </ShowIf>
      </SmoothResizeWrapper>
      <div className="mt-4.5 flex justify-end">
        <BaseButton type="submit" size="sm" className="font-semibold" isLoading={update.isPending}>
          Save
        </BaseButton>
      </div>
    </form>
  );
}

type TSettingFieldProps = {
  id: string;
  label: string;
  help: string;
  value: string;
  onChange: (value: string) => void;
};

function SettingField(props: TSettingFieldProps) {
  const { id, label, help, value, onChange } = props;
  return (
    <div className="mt-3.5 first:mt-0">
      <Label htmlFor={id} className="mb-1.5 block text-body-sm font-semibold text-ink">
        {label}
      </Label>
      <Input
        id={id}
        type="number"
        min={1}
        value={value}
        aria-describedby={`${id}-help`}
        className="h-11 px-4.5 text-body-sm"
        onChange={(event) => onChange(event.target.value)}
      />
      <p id={`${id}-help`} className="mt-1.5 text-caption-sm text-muted">
        {help}
      </p>
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <div className="flex flex-col gap-3.5" aria-hidden="true">
      {[1, 2].map((field) => (
        <div key={field} className="flex flex-col gap-1.5">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-11 rounded-full" />
          <Skeleton className="h-4 w-40" />
        </div>
      ))}
      <Skeleton className="h-10 w-20 self-end rounded-full" />
    </div>
  );
}
