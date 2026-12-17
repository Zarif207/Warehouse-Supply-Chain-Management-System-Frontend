"use client";

import { MapPin, Plus, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { countShelves, countUsedShelves } from "../warehouse-structure";
import type { TWarehouse, TWarehouseFormValues } from "../warehouses.types";
import { WarehouseFormDialog } from "./WarehouseFormDialog";

type TWarehousesSectionProps = {
  initialWarehouses: TWarehouse[];
  base: string;
  planName: string;
  warehousesLimit: number;
};

export function WarehousesSection(props: TWarehousesSectionProps) {
  const { initialWarehouses, base, planName, warehousesLimit } = props;
  const [warehouses, setWarehouses] = useState(initialWarehouses);
  const [isAdding, setIsAdding] = useState(false);
  const remaining = Math.max(0, warehousesLimit - warehouses.length);

  const handleSave = (values: TWarehouseFormValues) => {
    const created: TWarehouse = {
      ...values,
      id: `w-${Date.now()}`,
      managers: [],
      stockValue: 0,
      staffOnShift: 0,
      zones: [],
      hasDetails: false,
    };
    setWarehouses((current) => [created, ...current]);
    setIsAdding(false);
    toast.success("Warehouse added", { description: values.name });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button onClick={() => setIsAdding(true)} disabled={remaining === 0}>
          <Plus aria-hidden="true" />
          Add warehouse
        </Button>
      </div>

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
              {remaining === 0
                ? `The ${planName} plan allows ${warehousesLimit} warehouses`
                : `${remaining} more on the ${planName} plan`}
            </span>
          </button>
        </li>
      </ul>

      <WarehouseFormDialog
        open={isAdding}
        existingNames={warehouses.map((warehouse) => warehouse.name)}
        onSave={handleSave}
        onClose={() => setIsAdding(false)}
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
  const shelves = countShelves(warehouse.zones);
  const used = countUsedShelves(warehouse.zones);
  const needsAttention = shelves.expiring + shelves.blocked;
  const share = shelves.total === 0 ? 0 : Math.round((used / shelves.total) * 100);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>
          {warehouse.hasDetails ? (
            <Link href={`${base}/warehouses/${warehouse.id}`} className="hover:underline">
              {warehouse.name}
            </Link>
          ) : (
            warehouse.name
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 text-body-sm text-muted">
          <span className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            {warehouse.address}, {warehouse.city}
          </span>
          <span className="flex items-center gap-2">
            <UserRound className="size-4 shrink-0" aria-hidden="true" />
            {warehouse.managers.length > 0
              ? warehouse.managers.join(", ")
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
        <dl className="grid grid-cols-3 gap-2 text-center">
          <Figure label="Stock value" value={formatBdt(warehouse.stockValue)} />
          <Figure label="Staff on shift" value={formatCount(warehouse.staffOnShift)} />
          <Figure label="Shelves" value={formatCount(shelves.total)} />
        </dl>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">
            {formatCount(used)} of {formatCount(shelves.total)} shelves in use
          </Badge>
          {needsAttention > 0 && <Badge variant="error">{needsAttention} need attention</Badge>}
        </div>
        {!warehouse.hasDetails && (
          <p className="text-body-sm text-muted">
            Details open after the backend saves this warehouse.
          </p>
        )}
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
