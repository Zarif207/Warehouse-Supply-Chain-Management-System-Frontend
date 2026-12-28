"use client";

import { Check, LoaderCircle, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FieldRow, FormError, TextField } from "@/components/form/FormField";
import { useDraft } from "@/components/form/useDraft";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { isApiError } from "@/lib/apiError";
import { readCity } from "@/modules/public/auth/register-company/new-company-city";
import { useWarehouseSetup } from "../useWarehouseSetup";
import { countShelves, warehouseSizes, type TSizeKey } from "../warehouse-sizes";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { SizeCards } from "./SizeCards";

const CODE = /^[A-Za-z0-9]{2,10}$/;

// Screen 3.2.
export function FirstWarehouseSection(props: { base: string }) {
  const { base } = props;
  const router = useRouter();
  const [sizeKey, setSizeKey] = useState<TSizeKey>("small");
  const { run, hasWarehouse, finished } = useWarehouseSetup();
  const draft = useDraft({ name: "", code: "", city: readCity(), address: "" });
  const { name, code, city, address } = draft.values;
  const size = warehouseSizes.find((item) => item.key === sizeKey) ?? warehouseSizes[1];
  const shelves = size ? countShelves(size) : 0;
  const isBusy = run.isPending || run.isSuccess;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isBusy || !size) return;
    const missing: Record<string, string> = {};
    if (!name.trim()) missing.name = "Enter a name.";
    if (!CODE.test(code)) missing.code = "2 to 10 letters or numbers.";
    if (!city.trim()) missing.city = "Enter the city.";
    if (!address.trim()) missing.address = "Enter the address.";
    if (Object.keys(missing).length > 0) {
      draft.setErrors(missing);
      return;
    }
    draft.setFormError("");
    run.mutate(
      { values: { name: name.trim(), code, city: city.trim(), address: address.trim() }, size },
      {
        onSuccess: () => router.push(`${base}/dashboard`),
        onError: (error) => {
          // A taken short code is the only conflict the warehouse itself can have.
          const onWarehouse = !hasWarehouse && isApiError(error) && error.kind === "conflict";
          draft.fail(error, onWarehouse ? "code" : undefined);
        },
      },
    );
  };

  const action = run.isError && hasWarehouse ? "Finish the rest" : "Create warehouse";

  return (
    <form onSubmit={submit} noValidate className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-6 sm:px-8">
        <Panel className="overflow-hidden bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-3 px-5 pt-5">
            <div className="pb-3">
              <h2 className="text-title-md">{size?.title ?? "Choose a size"}</h2>
              <p className="text-display-xl">
                {shelves} <span className="text-body-sm">shelves to start</span>
              </p>
            </div>
            <WarehouseArt name={name || "Warehouse"} goods={[]} className="w-32 sm:w-40" />
          </div>
          <div className="road h-4" />
        </Panel>
        <Panel className="flex flex-col gap-6 p-4 sm:p-7">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-display-xl text-balance">How big is your warehouse?</h1>
            <p className="text-body-md text-muted">
              Pick the closest. We make the shelf codes, and you can change them any time.
            </p>
          </div>
          <SizeCards value={sizeKey} onChange={setSizeKey} disabled={isBusy || hasWarehouse} />
        </Panel>

        <Panel className="flex flex-col gap-4 p-4 sm:p-7">
          <h2 className="text-title-md">Where is it?</h2>
          <FieldRow>
            <TextField
              placeholder="Dhaka Main"
              label="Warehouse name"
              autoFocus
              maxLength={120}
              disabled={hasWarehouse}
              value={name}
              error={draft.errors.name}
              onChange={(value) => draft.set("name", value)}
            />
            <TextField
              placeholder="DHK"
              label="Short code"
              hint="Shown on shelf labels, such as DHK."
              maxLength={10}
              autoCapitalize="characters"
              disabled={hasWarehouse}
              value={code}
              error={draft.errors.code}
              onChange={(value) => draft.set("code", value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
            />
          </FieldRow>
          <FieldRow>
            <TextField
              placeholder="Dhaka"
              label="City"
              maxLength={80}
              disabled={hasWarehouse}
              value={city}
              error={draft.errors.city}
              onChange={(value) => draft.set("city", value)}
            />
            <TextField
              placeholder="Plot 4, Tongi Industrial Area"
              label="Address"
              icon={MapPin}
              maxLength={500}
              disabled={hasWarehouse}
              value={address}
              error={draft.errors.address}
              onChange={(value) => draft.set("address", value)}
            />
          </FieldRow>
          <SmoothResizeWrapper>
            {finished.length > 0 ? (
              <ul
                className="grid gap-1.5 rounded-md bg-surface-soft p-4 text-body-sm sm:grid-cols-2"
                aria-live="polite"
              >
                {finished.map((label) => (
                  <li key={label} className="flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-success" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            ) : null}
          </SmoothResizeWrapper>
          <FormError message={draft.formError} />
        </Panel>
      </div>

      <div className="safe-bottom sticky bottom-0 border-t border-hairline bg-canvas">
        <div className="flex items-center justify-end gap-3 px-4 py-3 sm:px-10">
          <p className="mr-auto hidden text-body-sm text-muted sm:block">Next: invite your team</p>
          <BaseButton
            variant="secondary"
            className="flex-1 sm:flex-none"
            disabled={isBusy}
            onClick={() => router.push(`${base}/dashboard`)}
          >
            Skip for now
          </BaseButton>
          <BaseButton type="submit" className="flex-1 sm:flex-none" disabled={isBusy}>
            {isBusy ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : null}
            {isBusy ? (shelves > 0 ? `Making ${shelves} shelves` : "Making it") : action}
          </BaseButton>
        </div>
      </div>
    </form>
  );
}
