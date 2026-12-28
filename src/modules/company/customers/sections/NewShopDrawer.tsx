"use client";

import { Mail, MapPin, Phone, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { FieldRow, FormError, FormField, TextField } from "@/components/form/FormField";
import { LoadFailedLine } from "@/components/form/LoadFailedLine";
import { useDirtyGuard, useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { isEmail, isPhone, isWholeNumberAtLeast } from "@/lib/validation";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ShopFront } from "../art/ShopFront";
import { defaultPaymentDays, type TNewShop } from "../customers.types";
import { useCreateShop, useShopSellers } from "../services/customers.service.hooks";

type TNewShopDrawerProps = { isOpen: boolean; onClose: () => void; base: string };

export function NewShopDrawer(props: TNewShopDrawerProps) {
  const { isOpen, onClose, base } = props;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="form">
      <Drawer.Page id="form" title="New shop" description="Fill in the sign">
        <NewShopForm base={base} />
      </Drawer.Page>
    </Drawer>
  );
}

const emptyShop = {
  name: "",
  contactPerson: "",
  phone: "",
  area: "",
  address: "",
  email: "",
  homeWarehouseId: "",
  sellerId: "",
  creditLimit: "",
  paymentTermsDays: "",
};
type TShopForm = typeof emptyShop;

const MONEY = /^\d{1,10}(\.\d{1,2})?$/;

function NewShopForm(props: { base: string }) {
  const { base } = props;
  const router = useRouter();
  const drawer = useDrawerSelector();
  const { role } = useWorkspaceSession();
  const setsTerms = role !== "staff";
  const form = useDraft<TShopForm>(emptyShop);
  const warehouses = useWarehouses();
  const sellers = useShopSellers(setsTerms);
  const create = useCreateShop();
  useDirtyGuard(form.isDirty, drawer.setDirty);

  const choices = (warehouses.data ?? []).filter((warehouse) => warehouse.isActive);
  // The only warehouse is filled in.
  const homeWarehouseId =
    form.values.homeWarehouseId || (choices.length === 1 ? choices[0].id : "");
  const inWarehouse = (sellers.data ?? []).filter(
    (seller) =>
      !homeWarehouseId || seller.warehouses.some((warehouse) => warehouse.id === homeWarehouseId),
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const values = { ...form.values, homeWarehouseId };
    const errors = validate(values);
    form.setErrors(errors);
    if (Object.keys(errors).length > 0) return;

    create.mutate(toBody(values, setsTerms), {
      onSuccess: (shop) => {
        toast.success(`${shop.name} is saved.`);
        drawer.close();
        router.push(`${base}/customers/${shop.id}`);
      },
      onError: (error) => {
        if (isApiError(error) && error.kind === "conflict") {
          form.setErrors({ phone: "This phone number already belongs to another shop." });
          return;
        }
        form.fail(error);
      },
    });
  };

  const { values, errors, set } = form;

  return (
    <form noValidate onSubmit={submit} className="flex flex-1 flex-col">
      <Drawer.Body className="gap-2 py-3">
        <div className="flex justify-center rounded-lg bg-info-soft px-4 py-1">
          <div className="w-52 sm:w-36">
            <ShopFront
              name={values.name.trim() || "Shop name"}
              sub={values.address.trim() || values.area.trim() || undefined}
            />
          </div>
        </div>
        <TextField
          label="Shop name"
          placeholder="Name on the shop sign"
          value={values.name}
          maxLength={120}
          error={errors.name}
          onChange={(value) => set("name", value)}
        />
        <FieldRow>
          <TextField
            label="Contact person"
            placeholder="Who you speak to"
            isOptional
            icon={UserRound}
            value={values.contactPerson}
            maxLength={120}
            error={errors.contactPerson}
            onChange={(value) => set("contactPerson", value)}
          />
          <TextField
            label="Phone"
            placeholder="01XXXXXXXXX"
            icon={Phone}
            type="tel"
            inputMode="tel"
            value={values.phone}
            error={errors.phone}
            onChange={(value) => set("phone", value)}
          />
        </FieldRow>
        <FieldRow>
          <TextField
            label="Area"
            placeholder="Part of town"
            isOptional
            value={values.area}
            maxLength={80}
            error={errors.area}
            onChange={(value) => set("area", value)}
          />
          <TextField
            label="Address"
            placeholder="Road and number"
            isOptional
            icon={MapPin}
            value={values.address}
            maxLength={500}
            error={errors.address}
            onChange={(value) => set("address", value)}
          />
        </FieldRow>
        <FieldRow>
          <TextField
            label="Email"
            placeholder="name@example.com"
            isOptional
            icon={Mail}
            type="email"
            value={values.email}
            error={errors.email}
            onChange={(value) => set("email", value)}
          />
          <FormField label="Home warehouse" error={errors.homeWarehouseId}>
            {(field) =>
              warehouses.isPending ? (
                <Skeleton className="h-field rounded-full" />
              ) : (
                <Select
                  {...field}
                  value={homeWarehouseId}
                  onChange={(event) => {
                    set("homeWarehouseId", event.target.value);
                    set("sellerId", "");
                  }}
                >
                  <option value="">Choose a warehouse</option>
                  {choices.map((warehouse) => (
                    <option key={warehouse.id} value={warehouse.id}>
                      {warehouse.name} ({warehouse.code})
                    </option>
                  ))}
                </Select>
              )
            }
          </FormField>
        </FieldRow>
        <ShowIf condition={Boolean(warehouses.error)}>
          <LoadFailedLine
            message="The warehouses did not load."
            error={warehouses.error}
            onRetry={() => warehouses.refetch()}
          />
        </ShowIf>
        <ShowIf condition={Boolean(sellers.error)}>
          <LoadFailedLine
            message="The sellers did not load."
            error={sellers.error}
            onRetry={() => sellers.refetch()}
          />
        </ShowIf>
        {setsTerms ? (
          <>
            <FormField label="Sold by" isOptional>
              {(field) =>
                sellers.isPending ? (
                  <Skeleton className="h-field rounded-full" />
                ) : (
                  <Select
                    {...field}
                    value={values.sellerId}
                    onChange={(event) => set("sellerId", event.target.value)}
                  >
                    <option value="">Nobody yet</option>
                    {inWarehouse.map((seller) => (
                      <option key={seller.id} value={seller.id}>
                        {seller.name}
                      </option>
                    ))}
                  </Select>
                )
              }
            </FormField>
            <FieldRow>
              <TextField
                label="Credit limit"
                isOptional
                unit="BDT"
                inputMode="decimal"
                placeholder="0"
                value={values.creditLimit}
                error={errors.creditLimit}
                onChange={(value) => set("creditLimit", value)}
              />
              <TextField
                label="Days to pay"
                isOptional
                unitAfter="days"
                inputMode="numeric"
                placeholder={String(defaultPaymentDays)}
                value={values.paymentTermsDays}
                error={errors.paymentTermsDays}
                onChange={(value) => set("paymentTermsDays", value.replace(/\D/g, ""))}
              />
            </FieldRow>
          </>
        ) : (
          <p className="rounded-sm bg-surface-soft px-4 py-3 text-body-sm text-body">
            This shop will be yours. Your manager sets its credit limit.
          </p>
        )}
        <FormError message={form.formError} />
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton variant="secondary" onClick={drawer.requestClose}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={create.isPending}>
          Save shop
        </BaseButton>
      </Drawer.Footer>
    </form>
  );
}

function plainAmount(value: string) {
  return value.replace(/,/g, "").trim();
}

function validate(values: TShopForm) {
  const errors: Record<string, string> = {};
  if (!values.name.trim()) errors.name = "Write the shop's name";
  if (!isPhone(values.phone)) errors.phone = "Write a phone number";
  if (values.email.trim() && !isEmail(values.email)) errors.email = "Write a full email address";
  if (!values.homeWarehouseId) errors.homeWarehouseId = "Choose a warehouse";
  const limit = plainAmount(values.creditLimit);
  if (limit && !MONEY.test(limit)) errors.creditLimit = "Write 0 or more";
  const days = values.paymentTermsDays.trim();
  if (days && (!isWholeNumberAtLeast(days, 0) || Number(days) > 365)) {
    errors.paymentTermsDays = "From 0 to 365";
  }
  return errors;
}

// A field left empty is not sent, so the server keeps its own default.
function toBody(values: TShopForm, setsTerms: boolean): TNewShop {
  const limit = plainAmount(values.creditLimit);
  const days = values.paymentTermsDays.trim();
  return {
    name: values.name.trim(),
    contactPerson: values.contactPerson.trim() || undefined,
    phone: values.phone.trim(),
    email: values.email.trim() || undefined,
    area: values.area.trim() || undefined,
    address: values.address.trim() || undefined,
    homeWarehouseId: values.homeWarehouseId,
    ...(setsTerms && {
      assignedStaffMemberId: values.sellerId || undefined,
      creditLimit: limit || undefined,
      paymentTermsDays: days ? Number(days) : undefined,
    }),
  };
}
