"use client";

import { Check, ChevronDown, Warehouse } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useWarehouseScope } from "./warehouse-scope";

// The warehouse the lists show, at the right of the top bar.
export function WarehouseSelect() {
  const { warehouses, warehouseId, setWarehouseId, isLoading } = useWarehouseScope();

  if (isLoading) return <Skeleton className="h-10 w-40 rounded-full" />;
  if (warehouses.length === 0) return null;

  const chosen =
    warehouses.find((warehouse) => warehouse.id === warehouseId) ??
    (warehouses.length === 1 ? warehouses[0] : undefined);
  const choices = [{ id: "", name: "All warehouses" }, ...warehouses];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <BaseButton variant="secondary" size="sm" className="max-w-36 max-sm:px-3 sm:max-w-56">
          <Warehouse aria-hidden="true" className="max-sm:hidden" />
          <span className="truncate">{chosen?.name ?? "All warehouses"}</span>
          <ChevronDown aria-hidden="true" />
        </BaseButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-80 overflow-y-auto">
        {(warehouses.length === 1 ? warehouses : choices).map((warehouse) => (
          <DropdownMenuItem key={warehouse.id} onSelect={() => setWarehouseId(warehouse.id)}>
            <span className="flex-1">{warehouse.name}</span>
            {warehouse.id === (chosen?.id ?? "") ? (
              <Check className="size-4" aria-hidden="true" />
            ) : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
