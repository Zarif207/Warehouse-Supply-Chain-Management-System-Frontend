"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

export type TScopeWarehouse = { id: string; name: string; code: string };

type TWarehouseScope = {
  // "" means every warehouse the person may see.
  warehouseId: string;
  setWarehouseId: (warehouseId: string) => void;
  warehouses: TScopeWarehouse[];
  isLoading: boolean;
};

const WarehouseScopeContext = createContext<TWarehouseScope | null>(null);

// The warehouse chosen in the top bar; lists use it as their `warehouseId` filter. It is kept per
// company for this browser tab.
export function WarehouseScopeProvider(props: { children: ReactNode }) {
  const { children } = props;
  const { activeCompany, role, membership } = useWorkspaceSession();
  const storageKey = `stockflow:warehouse:${activeCompany.id}`;
  const [chosen, setChosen] = useState(() =>
    typeof window === "undefined" ? "" : (window.sessionStorage.getItem(storageKey) ?? ""),
  );
  // `/me` lists a member's warehouses; the owner has all of them, so they are read.
  const all = useWarehouses(role === "owner");
  const warehouses = role === "owner" ? (all.data ?? []) : membership.warehouses;
  const isLoading = role === "owner" && all.isPending;
  const warehouseId = warehouses.some((warehouse) => warehouse.id === chosen) ? chosen : "";

  const setWarehouseId = (next: string) => {
    setChosen(next);
    window.sessionStorage.setItem(storageKey, next);
  };

  return (
    <WarehouseScopeContext value={{ warehouseId, setWarehouseId, warehouses, isLoading }}>
      {children}
    </WarehouseScopeContext>
  );
}

export function useWarehouseScope() {
  const scope = use(WarehouseScopeContext);
  if (!scope) throw new Error("useWarehouseScope must be used inside WarehouseScopeProvider");
  return scope;
}
