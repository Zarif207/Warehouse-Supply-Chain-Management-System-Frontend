"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import {
  useCreateSupplier,
  useSuppliers,
  useUpdateSupplier,
} from "../services/suppliers.service.hooks";
import type { TSupplier, TSupplierFormValues } from "../suppliers.types";
import { SupplierFormDialog } from "./SupplierFormDialog";
import { SuppliersTable } from "./SuppliersTable";
import { useSupplierFormErrors } from "./useSupplierFormErrors";

type TSuppliersSectionProps = {
  companySlug: string;
  // Owner and manager add and edit suppliers; staff cannot.
  canEdit: boolean;
};

// null: closed, "add": new supplier, otherwise the supplier being edited.
type TFormTarget = "add" | TSupplier | null;

export function SuppliersSection(props: TSuppliersSectionProps) {
  const { companySlug, canEdit } = props;
  const searchParams = useSearchParams();
  const [formTarget, setFormTarget] = useState<TFormTarget>(null);
  const { serverErrors, handleError, clearErrors } = useSupplierFormErrors();

  const query = searchParams.get("q") ?? "";
  const access = searchParams.get("access") ?? "all";
  const owing = searchParams.get("owing") ?? "all";
  const suppliersQuery = useSuppliers({ query: useDeferredValue(query), access, owing });
  const edited = formTarget !== null && formTarget !== "add" ? formTarget : null;
  const create = useCreateSupplier();
  const update = useUpdateSupplier(edited?.id ?? "");

  const suppliers = suppliersQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = suppliersQuery.data?.pages[0]?.meta?.total ?? 0;

  const closeForm = () => {
    setFormTarget(null);
    clearErrors();
  };

  const handleSave = (values: TSupplierFormValues) => {
    const done = (message: string) => {
      toast.success(message, { description: values.name });
      closeForm();
    };
    if (edited) {
      update.mutate(values, { onSuccess: () => done("Supplier updated"), onError: handleError });
    } else {
      create.mutate(values, { onSuccess: () => done("Supplier added"), onError: handleError });
    }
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

      {suppliersQuery.isSuccess && (
        <p className="text-body-sm text-muted" aria-live="polite">
          Showing {suppliers.length} of {total} suppliers
        </p>
      )}

      <div className="rounded-md border border-hairline bg-canvas">
        {suppliersQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
        {suppliersQuery.isError &&
          (isApiError(suppliersQuery.error) && suppliersQuery.error.kind === "forbidden" ? (
            <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
          ) : (
            <ErrorState
              message={suppliersQuery.error.message}
              onRetry={() => suppliersQuery.refetch()}
            />
          ))}
        {suppliersQuery.isSuccess &&
          (suppliers.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No suppliers match your filters"
              description="Try a different search or clear the filters."
              action={
                <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <SuppliersTable
              suppliers={suppliers}
              companySlug={companySlug}
              canEdit={canEdit}
              onEdit={setFormTarget}
            />
          ))}
        {suppliersQuery.isSuccess && (
          <InfiniteScrollFooter
            shown={suppliers.length}
            total={total}
            onLoadMore={() => {
              if (suppliersQuery.hasNextPage && !suppliersQuery.isFetchingNextPage) {
                void suppliersQuery.fetchNextPage();
              }
            }}
          />
        )}
      </div>

      <SupplierFormDialog
        open={formTarget !== null}
        supplier={edited}
        saving={create.isPending || update.isPending}
        serverErrors={serverErrors}
        onSave={handleSave}
        onClose={closeForm}
      />
    </div>
  );
}
