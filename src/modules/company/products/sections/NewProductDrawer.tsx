"use client";

import { Barcode, Clock, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { PackArt } from "@/components/art/PackArt";
import { FieldRow, FormError, FormField, TextField } from "@/components/form/FormField";
import { LoadFailedLine } from "@/components/form/LoadFailedLine";
import { SwitchRow } from "@/components/form/SwitchRow";
import { useDirtyGuard, useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import { useSupplierChoices } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import {
  useCategories,
  useCreateCategory,
  useCreateProduct,
} from "../services/products.service.hooks";
import type { TNewProductValues } from "../products.types";

type TNewProductDrawerProps = { isOpen: boolean; onClose: () => void };

export function NewProductDrawer(props: TNewProductDrawerProps) {
  const { isOpen, onClose } = props;
  // A new number gives the next product an empty form after "Save and add another".
  const [round, setRound] = useState(0);

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="form">
      <Drawer.Page id="form" title="Add a product">
        <NewProductForm key={round} onAddAnother={() => setRound((current) => current + 1)} />
      </Drawer.Page>
    </Drawer>
  );
}

const emptyProduct: TNewProductValues = {
  name: "",
  sku: "",
  cartonSize: "",
  buyingPrice: "",
  sellingPrice: "",
  categoryId: "",
  mainSupplierId: "",
  barcode: "",
  reorderPoint: "",
  tracksBatch: true,
};

const moneyPattern = /^\d{1,10}(\.\d{1,2})?$/;

function NewProductForm(props: { onAddAnother: () => void }) {
  const { onAddAnother } = props;
  const drawer = useDrawerSelector();
  const form = useDraft<TNewProductValues>(emptyProduct);
  const categories = useCategories();
  const suppliers = useSupplierChoices();
  const create = useCreateProduct();
  const [isAnother, setAnother] = useState(false);
  useDirtyGuard(form.isDirty, drawer.setDirty);
  const { values, errors } = form;
  const categoryName = categories.data?.find((item) => item.id === values.categoryId)?.name;
  const tone = toneOf(values.name);

  const save = (andAnother: boolean) => {
    const found = validate(values);
    form.setErrors(found);
    if (Object.keys(found).length > 0) return;
    setAnother(andAnother);
    create.mutate(values, {
      onSuccess: (product) => {
        toast.success(`${product.name} is saved.`);
        if (andAnother) onAddAnother();
        else drawer.close();
      },
      onError: (error) => {
        const code = isApiError(error) ? error.code : "";
        form.fail(error, code === "BARCODE_EXISTS" ? "barcode" : "sku");
      },
    });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    save(false);
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-1 flex-col">
      <Drawer.Body>
        <FormError message={form.formError} />
        <div className="flex items-start gap-4 rounded-md bg-surface-soft p-3">
          <span
            className={cn(
              "flex size-24 shrink-0 items-center justify-center rounded-md",
              tone.ground,
              tone.art,
            )}
          >
            <PackArt kind={packKindOf(values.name, categoryName)} className="size-16" />
          </span>
          <TextField
            placeholder="Mango juice 250 ml"
            label="Name"
            className="flex-1"
            value={values.name}
            error={errors.name}
            onChange={(value) => form.set("name", value)}
            autoComplete="off"
            autoFocus
          />
        </div>
        <FieldRow>
          <TextField
            label="SKU"
            placeholder="We make one if empty"
            value={values.sku}
            error={errors.sku}
            onChange={(value) => form.set("sku", value)}
            autoComplete="off"
          />
          <TextField
            placeholder="24"
            label="Pieces in a carton"
            inputMode="numeric"
            value={values.cartonSize}
            error={errors.cartonSize}
            onChange={(value) => form.set("cartonSize", value)}
          />
        </FieldRow>
        <FieldRow className="grid-cols-2">
          <TextField
            placeholder="18"
            label="Buying price"
            unit="BDT"
            inputMode="decimal"
            value={values.buyingPrice}
            error={errors.buyingPrice}
            onChange={(value) => form.set("buyingPrice", value)}
          />
          <TextField
            placeholder="25"
            label="Selling price"
            unit="BDT"
            inputMode="decimal"
            value={values.sellingPrice}
            error={errors.sellingPrice}
            onChange={(value) => form.set("sellingPrice", value)}
          />
        </FieldRow>
        <FieldRow className="items-start">
          <CategoryField
            value={values.categoryId}
            error={errors.categoryId}
            onChange={(value) => form.set("categoryId", value)}
          />
          <FormField label="Main supplier" isOptional error={errors.mainSupplierId}>
            {(field) =>
              suppliers.isPending ? (
                <Skeleton className="h-field w-full rounded-full" />
              ) : (
                <Select
                  {...field}
                  value={values.mainSupplierId}
                  onChange={(event) => form.set("mainSupplierId", event.target.value)}
                >
                  <option value="">No main supplier</option>
                  {(suppliers.data ?? []).map((supplier) => (
                    <option key={supplier.id} value={supplier.id}>
                      {supplier.name}
                    </option>
                  ))}
                </Select>
              )
            }
          </FormField>
        </FieldRow>
        <ShowIf condition={Boolean(suppliers.error)}>
          <LoadFailedLine
            message="The suppliers did not load."
            error={suppliers.error}
            onRetry={() => suppliers.refetch()}
          />
        </ShowIf>
        <FieldRow>
          <TextField
            placeholder="8901234567890"
            label="Barcode"
            isOptional
            icon={Barcode}
            value={values.barcode}
            error={errors.barcode}
            onChange={(value) => form.set("barcode", value)}
            autoComplete="off"
          />
          <TextField
            placeholder="100"
            label="Order again at"
            unitAfter="pieces"
            inputMode="numeric"
            value={values.reorderPoint}
            error={errors.reorderPoint}
            onChange={(value) => form.set("reorderPoint", value)}
          />
        </FieldRow>
        <SwitchRow
          label="Has a batch and an expiry date"
          explanation="Turn off for things like a bucket"
          icon={Clock}
          isOn={values.tracksBatch}
          onChange={(isOn) => form.set("tracksBatch", isOn)}
        />
        <Earning buying={values.buyingPrice} selling={values.sellingPrice} />
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton
          variant="secondary"
          onClick={() => save(true)}
          isLoading={create.isPending && isAnother}
          disabled={create.isPending}
        >
          Save and add another
        </BaseButton>
        <BaseButton
          type="submit"
          isLoading={create.isPending && !isAnother}
          disabled={create.isPending}
        >
          Save product
        </BaseButton>
      </Drawer.Footer>
    </form>
  );
}

type TCategoryFieldProps = { value: string; error?: string; onChange: (value: string) => void };

// Choose a category, or make one without leaving the panel.
function CategoryField(props: TCategoryFieldProps) {
  const { value, error, onChange } = props;
  const categories = useCategories();
  const create = useCreateCategory();
  const [name, setName] = useState<string | null>(null);

  const add = () => {
    const trimmed = name?.trim();
    if (!trimmed) return;
    create.mutate(trimmed, {
      onSuccess: (category) => {
        onChange(category.id);
        setName(null);
      },
    });
  };

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <FormField label="Category" error={error}>
        {(field) =>
          categories.isPending ? (
            <Skeleton className="h-field w-full rounded-full" />
          ) : (
            <Select {...field} value={value} onChange={(event) => onChange(event.target.value)}>
              <option value="">Choose a category</option>
              {(categories.data ?? []).map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </Select>
          )
        }
      </FormField>
      <ShowIf condition={Boolean(categories.error)}>
        <LoadFailedLine
          message="The categories did not load."
          error={categories.error}
          onRetry={() => categories.refetch()}
        />
      </ShowIf>
      <SmoothResizeWrapper>
        {name === null ? (
          <BaseButton variant="tertiary" size="sm" className="px-1" onClick={() => setName("")}>
            <Plus aria-hidden="true" />
            New category
          </BaseButton>
        ) : (
          <div className="flex flex-col gap-2 p-1">
            <TextField
              placeholder="Drinks"
              label="New category"
              value={name}
              error={create.isError ? create.error.message : undefined}
              onChange={(next) => {
                setName(next);
                create.reset();
              }}
              // Enter adds the category and must not save the product.
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;
                event.preventDefault();
                add();
              }}
              autoComplete="off"
              autoFocus
            />
            <div className="flex gap-2">
              <BaseButton variant="secondary" size="sm" onClick={() => setName(null)}>
                Cancel
              </BaseButton>
              <BaseButton size="sm" onClick={add} isLoading={create.isPending}>
                Add category
              </BaseButton>
            </div>
          </div>
        )}
      </SmoothResizeWrapper>
    </div>
  );
}

function Earning(props: { buying: string; selling: string }) {
  const buying = props.buying.trim();
  const selling = props.selling.trim();
  const isKnown = moneyPattern.test(buying) && moneyPattern.test(selling);
  const earned = isKnown ? subtractMoney(selling, buying) : "0";
  const isLoss = compareMoney(earned, "0") < 0;

  return (
    <SmoothResizeWrapper>
      <ShowIf condition={isKnown}>
        <p
          role="status"
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 rounded-md px-5 py-4",
            isLoss ? "bg-error-soft text-error-strong" : "bg-success-soft text-success",
          )}
        >
          <span className="text-body-sm">
            {isLoss ? "You lose on each piece" : "You earn on each piece"}
          </span>
          <span className="text-title-md font-semibold tabular-nums">
            {formatMoney(earned.replace("-", ""))}
          </span>
        </p>
      </ShowIf>
    </SmoothResizeWrapper>
  );
}

function validate(values: TNewProductValues) {
  const errors: Record<string, string> = {};
  if (!values.name.trim()) errors.name = "Enter the product name.";
  if (!/^[1-9]\d{0,5}$/.test(values.cartonSize.trim())) {
    errors.cartonSize = "Enter how many pieces a carton holds.";
  }
  if (!moneyPattern.test(values.buyingPrice.trim())) errors.buyingPrice = "Enter the price.";
  if (!moneyPattern.test(values.sellingPrice.trim())) errors.sellingPrice = "Enter the price.";
  if (!values.categoryId) errors.categoryId = "Choose a category.";
  if (!/^\d{1,9}$/.test(values.reorderPoint.trim())) errors.reorderPoint = "Enter a whole number.";
  return errors;
}
