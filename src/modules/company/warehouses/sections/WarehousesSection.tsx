"use client";

import { MapPin, Plus, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { toFieldErrors } from "@/lib/apiError";
import { useCreateWarehouse } from "../services/warehouses.service.hooks";
import type { TWarehouse, TWarehouseFormValues } from "../warehouses.types";
import { WarehouseFormDialog } from "./WarehouseFormDialog";

type TWarehousesSectionProps = {
  description: string;
  warehouses: TWarehouse[];
  base: string;
  // Both are missing during a trial that has no plan yet; the server then sets the limit.
  planName?: string;
  warehousesLimit?: number;
};

export function WarehousesSection(props: TWarehousesSectionProps) {
  const { description, warehouses, base, planName, warehousesLimit } = props;
  const [isAdding, setIsAdding] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const create = useCreateWarehouse();
  const remaining =
    warehousesLimit === undefined ? null : Math.max(0, warehousesLimit - warehouses.length);

  const closeForm = () => {
    setIsAdding(false);
    setServerErrors({});
  };

  const handleSave = (values: TWarehouseFormValues) => {
    create.mutate(values, {
      onSuccess: () => {
        closeForm();
        toast.success("Warehouse added", { description: values.name });
      },
      onError: (error) => {
        const fields = toFieldErrors(error);
        if (Object.keys(fields).length > 0) setServerErrors(fields);
        else toast.error(error.message);
      },
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Warehouses"
        description={description}
        actions={
          <Button onClick={() => setIsAdding(true)} disabled={remaining === 0}>
            <Plus aria-hidden="true" />
            Add warehouse
          </Button>
        }
      />

      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {warehouses.map((warehouse) => (
          <li key={warehouse.id}>
            <WarehouseCard warehouse={warehouse} base={base} />
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            disabled={remaining === 0}
            className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-1 rounded-md border border-dashed border-border-strong p-6 text-center hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="text-title-md">+ Add a warehouse</span>
            <span className="text-body-sm text-muted">
              {remaining === null
                ? "Choose a plan to see how many fit"
                : remaining === 0
                  ? `The ${planName} plan allows ${warehousesLimit} warehouses`
                  : `${remaining} more on the ${planName} plan`}
            </span>
          </button>
        </li>
      </ul>

      <WarehouseFormDialog
        open={isAdding}
        saving={create.isPending}
        serverErrors={serverErrors}
        onSave={handleSave}
        onClose={closeForm}
      />
    </div>
  );
}

type TWarehouseCardProps = {
  warehouse: TWarehouse;
  base: string;
};

function WarehouseCard(props: TWarehouseCardProps) {
  const { warehouse, base } = props;
  const used = warehouse.shelvesUsed;
  const total = warehouse.shelvesTotal;
  const share = total === 0 ? 0 : Math.round((used / total) * 100);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>
          <Link href={`${base}/warehouses/${warehouse.id}`} className="hover:underline">
            {warehouse.name}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 text-body-sm text-muted">
          <span className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            {warehouse.address}
          </span>
          <span className="flex items-center gap-2">
            <UserRound className="size-4 shrink-0" aria-hidden="true" />
            {warehouse.managers.length > 0
              ? warehouse.managers.map((manager) => manager.name).join(", ")
              : "No manager assigned yet"}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <p className="flex items-baseline justify-between">
            <span className="text-caption text-muted">Space used</span>
            <span className="text-title-sm">{share}%</span>
          </p>
          <div
            role="progressbar"
            aria-label={`Space used in ${warehouse.name}`}
            aria-valuenow={share}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2 rounded-full bg-surface-strong"
          >
            <div className="h-full rounded-full bg-ink" style={{ width: `${share}%` }} />
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-2 text-center">
          <div className="col-span-2">
            <Figure label="Stock value" value={formatMoney(warehouse.stockValue)} />
          </div>
          <Figure label="Code" value={warehouse.code} />
          <Figure label="Shelves" value={formatCount(total)} />
        </dl>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">
            {formatCount(used)} of {formatCount(total)} shelves in use
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

function Figure(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div className="rounded-sm bg-surface-soft p-3">
      <dd className="text-title-sm">{value}</dd>
      <dt className="text-caption text-muted">{label}</dt>
    </div>
  );
}
