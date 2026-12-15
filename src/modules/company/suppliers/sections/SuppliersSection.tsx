"use client";

import { Plus, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import type { TSupplier, TSupplierFormValues } from "../suppliers.types";
import { SupplierFormDialog } from "./SupplierFormDialog";
import { SuppliersTable } from "./SuppliersTable";

type TSuppliersSectionProps = {
  initialSuppliers: TSupplier[];
  // Owner and manager add and edit suppliers; staff cannot.
  canEdit: boolean;
};

// null: closed, "add": new supplier, otherwise the supplier being edited.
type TFormTarget = "add" | TSupplier | null;

export function SuppliersSection(props: TSuppliersSectionProps) {
  const { initialSuppliers, canEdit } = props;
  const searchParams = useSearchParams();
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [formTarget, setFormTarget] = useState<TFormTarget>(null);

  const query = searchParams.get("q") ?? "";
  const access = searchParams.get("access") ?? "all";
  const owing = searchParams.get("owing") ?? "all";
  const visible = filterSuppliers(suppliers, { query, access, owing });
  const edited = formTarget !== null && formTarget !== "add" ? formTarget : null;

  const handleSave = (values: TSupplierFormValues) => {
    if (edited) {
      setSuppliers((current) =>
        current.map((item) => (item.id === edited.id ? { ...item, ...values } : item)),
      );
    } else {
      const created: TSupplier = { ...values, id: `s-${Date.now()}`, openOrders: 0, payable: 0 };
      setSuppliers((current) => [created, ...current]);
    }
    setFormTarget(null);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search suppliers"
            placeholder="Search by name, contact or phone"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="xl:w-48">
          <Select
            aria-label="Filter by how orders are answered"
            value={access}
            onChange={(event) => setUrlParam("access", event.target.value, "all")}
          >
            <option value="all">All suppliers</option>
            <option value="portal">Portal</option>
            <option value="phone">By phone</option>
          </Select>
        </div>
        <div className="xl:w-48">
          <Select
            aria-label="Filter by amount owed"
            value={owing}
            onChange={(event) => setUrlParam("owing", event.target.value, "all")}
          >
            <option value="all">Any amount owed</option>
            <option value="owed">We owe money</option>
            <option value="clear">Nothing owed</option>
          </Select>
        </div>
        {canEdit && (
          <Button onClick={() => setFormTarget("add")}>
            <Plus aria-hidden="true" />
            Add supplier
          </Button>
        )}
      </div>

      <p className="text-body-sm text-muted" aria-live="polite">
        Showing {visible.length} of {suppliers.length} suppliers
      </p>

      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <p className="text-title-md">No suppliers match your filters</p>
            <Button variant="secondary" size="sm" onClick={clearUrlParams}>
              Clear filters
            </Button>
          </div>
        ) : (
          <SuppliersTable suppliers={visible} canEdit={canEdit} onEdit={setFormTarget} />
        )}
      </div>

      <SupplierFormDialog
        open={formTarget !== null}
        supplier={edited}
        onSave={handleSave}
        onClose={() => setFormTarget(null)}
      />
    </div>
  );
}

type TFilters = { query: string; access: string; owing: string };

function filterSuppliers(suppliers: TSupplier[], filters: TFilters) {
  const { query, access, owing } = filters;
  const needle = query.trim().toLowerCase();

  return suppliers.filter((supplier) => {
    if (access === "portal" && !supplier.usesPortal) return false;
    if (access === "phone" && supplier.usesPortal) return false;
    if (owing === "owed" && supplier.payable === 0) return false;
    if (owing === "clear" && supplier.payable > 0) return false;
    if (!needle) return true;
    return [supplier.name, supplier.contactPerson, supplier.phone].some((value) =>
      value.toLowerCase().includes(needle),
    );
  });
}
