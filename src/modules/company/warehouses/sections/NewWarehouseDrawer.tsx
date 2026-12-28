"use client";

import { Grid3x3, MapPin, UserPlus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FormError, TextField } from "@/components/form/FormField";
import { useDirtyGuard, useDraft } from "@/components/form/useDraft";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { TimeLine } from "@/components/TimeLine";
import { Button } from "@/components/ui/button";
import { useCreateWarehouse } from "../services/warehouses.service.hooks";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import type { TWarehouse, TWarehouseFormValues } from "../warehouses.types";

type TNewWarehouseDrawerProps = { isOpen: boolean; onClose: () => void; base: string };

export function NewWarehouseDrawer(props: TNewWarehouseDrawerProps) {
  const { isOpen, onClose, base } = props;
  const [created, setCreated] = useState<TWarehouse | null>(null);

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="form">
      <Drawer.Page id="form" title="New warehouse">
        <NewWarehouseForm onCreated={setCreated} />
      </Drawer.Page>
      <Drawer.Page id="ready" title={created ? `${created.name} is ready` : "Ready"}>
        {created ? <ReadyPage warehouse={created} base={base} /> : null}
      </Drawer.Page>
    </Drawer>
  );
}

function NewWarehouseForm(props: { onCreated: (warehouse: TWarehouse) => void }) {
  const { onCreated } = props;
  const drawer = useDrawerSelector();
  const form = useDraft<TWarehouseFormValues>({ name: "", code: "", city: "", address: "" });
  const create = useCreateWarehouse();
  useDirtyGuard(form.isDirty, drawer.setDirty);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = {
      name: form.values.name.trim(),
      code: form.values.code.trim().toUpperCase(),
      city: form.values.city.trim(),
      address: form.values.address.trim(),
    };
    const errors = validate(values);
    form.setErrors(errors);
    if (Object.keys(errors).length > 0) return;
    create.mutate(values, {
      onSuccess: (warehouse) => {
        onCreated(warehouse);
        drawer.open("ready");
      },
      onError: (error) => form.fail(error, "code"),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-1 flex-col">
      <Drawer.Body>
        <div className="overflow-hidden rounded-md bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-3 px-5 pt-5">
            <div className="pb-3">
              <p className="text-title-md">{form.values.name || "New warehouse"}</p>
              <p className="text-body-sm">{form.values.city}</p>
            </div>
            <WarehouseArt name={form.values.name || "Warehouse"} goods={[]} className="w-28" />
          </div>
          <div className="road h-4" />
        </div>
        <FormError message={form.formError} />
        <TextField
          placeholder="Dhaka Main"
          label="Name"
          value={form.values.name}
          error={form.errors.name}
          onChange={(value) => form.set("name", value)}
          autoComplete="off"
        />
        <TextField
          placeholder="DHK"
          label="Code"
          hint="Short, on every label. Cannot repeat."
          value={form.values.code}
          error={form.errors.code}
          onChange={(value) => form.set("code", value)}
          autoComplete="off"
          autoCapitalize="characters"
        />
        <TextField
          placeholder="Dhaka"
          label="City"
          value={form.values.city}
          error={form.errors.city}
          onChange={(value) => form.set("city", value)}
        />
        <TextField
          placeholder="Plot 4, Tongi Industrial Area"
          label="Address"
          icon={MapPin}
          value={form.values.address}
          error={form.errors.address}
          onChange={(value) => form.set("address", value)}
        />
        <div className="border-t border-hairline-soft pt-6">
          <TimeLine
            label="What comes next"
            steps={[
              {
                title: "The warehouse exists",
                description: "With RCV and Q-01 already in it",
                state: "current",
              },
              { title: "Add shelves", description: "Zones, racks and shelves", state: "open" },
              {
                title: "Invite a manager",
                description: "Someone has to confirm orders there",
                state: "open",
              },
            ]}
          />
        </div>
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton variant="secondary" onClick={drawer.requestClose}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={create.isPending}>
          Create warehouse
        </BaseButton>
      </Drawer.Footer>
    </form>
  );
}

function ReadyPage(props: { warehouse: TWarehouse; base: string }) {
  const { warehouse, base } = props;

  return (
    <>
      <Drawer.Body>
        <TimeLine
          label="What comes next"
          steps={[
            {
              title: "The warehouse exists",
              description: `${warehouse.code}, with RCV and Q-01 already in it`,
              state: "done",
            },
            { title: "Add shelves", description: "Zones, racks and shelves", state: "current" },
            {
              title: "Invite a manager",
              description: "Someone has to confirm orders there",
              state: "open",
            },
          ]}
        />
      </Drawer.Body>
      <Drawer.Footer>
        <Button asChild variant="secondary">
          <Link href={`${base}/employees?invite=MANAGER&warehouse=${warehouse.id}`}>
            <UserPlus aria-hidden="true" />
            Invite a manager
          </Link>
        </Button>
        <Button asChild>
          <Link href={`${base}/warehouses/${warehouse.id}/map?mode=edit`}>
            <Grid3x3 aria-hidden="true" />
            Add shelves
          </Link>
        </Button>
      </Drawer.Footer>
    </>
  );
}

function validate(values: TWarehouseFormValues) {
  const errors: Record<string, string> = {};
  if (!values.name) errors.name = "Enter the warehouse name.";
  if (!/^[A-Z0-9]{2,10}$/.test(values.code)) errors.code = "Use 2 to 10 letters or numbers.";
  if (!values.city) errors.city = "Enter the city.";
  if (!values.address) errors.address = "Enter the address.";
  return errors;
}
