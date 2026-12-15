"use client";

import { MapPin, Plus, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCount } from "@/lib/formatNumber";
import { countRacks, countShelves, countUsedShelves } from "../warehouse-structure";
import type { TWarehouse, TWarehouseFormValues } from "../warehouses.types";
import { WarehouseFormDialog } from "./WarehouseFormDialog";

type TWarehousesSectionProps = {
  initialWarehouses: TWarehouse[];
  base: string;
};

export function WarehousesSection(props: TWarehousesSectionProps) {
  const { initialWarehouses, base } = props;
  const [warehouses, setWarehouses] = useState(initialWarehouses);
  const [isAdding, setIsAdding] = useState(false);

  const handleSave = (values: TWarehouseFormValues) => {
    const created: TWarehouse = {
      ...values,
      id: `w-${Date.now()}`,
      managers: [],
      zones: [],
      hasDetails: false,
    };
    setWarehouses((current) => [created, ...current]);
    setIsAdding(false);
    toast.success("Warehouse added", { description: values.name });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-body-sm text-muted" aria-live="polite">
          {warehouses.length} warehouses
        </p>
        <Button onClick={() => setIsAdding(true)}>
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
        <dl className="grid grid-cols-3 gap-2 text-center">
          <Figure label="Zones" value={formatCount(warehouse.zones.length)} />
          <Figure label="Racks" value={formatCount(countRacks(warehouse.zones))} />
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
      <dd className="text-title-md">{value}</dd>
      <dt className="text-caption text-muted">{label}</dt>
    </div>
  );
}
