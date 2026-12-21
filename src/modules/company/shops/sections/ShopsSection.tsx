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
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { useCreateShop, useShops, useUpdateShop } from "../services/shops.service.hooks";
import type { TShop, TShopFormValues } from "../shops.types";
import { ShopFormDialog } from "./ShopFormDialog";
import { ShopsSummary } from "./ShopsSummary";
import { ShopsTable } from "./ShopsTable";

type TShopsSectionProps = {
  companySlug: string;
  // Owner and manager, and staff with `canAddShops`, can add shops.
  canAdd: boolean;
  // Only the owner and managers can edit a shop or set its credit terms.
  canEdit: boolean;
};

// null: closed, "add": new shop, otherwise the shop being edited.
type TFormTarget = "add" | TShop | null;

export function ShopsSection(props: TShopsSectionProps) {
  const { companySlug, canAdd, canEdit } = props;
  const searchParams = useSearchParams();
  const { membership } = useWorkspaceSession();
  const [formTarget, setFormTarget] = useState<TFormTarget>(null);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});

  const query = searchParams.get("q") ?? "";
  const dues = searchParams.get("dues") ?? "all";
  const shopsQuery = useShops({ query: useDeferredValue(query), dues });
  const edited = formTarget !== null && formTarget !== "add" ? formTarget : null;
  const create = useCreateShop();
  const update = useUpdateShop(edited?.id ?? "");

  const shops = shopsQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = shopsQuery.data?.pages[0]?.meta?.total ?? 0;

  const closeForm = () => {
    setFormTarget(null);
    setServerErrors({});
  };

  const handleSave = (values: TShopFormValues) => {
    const done = (message: string) => {
      toast.success(message, { description: values.name });
      closeForm();
    };
    const fail = (error: Error) => {
      // A duplicate phone is a field error; every other failure keeps the form open with a toast.
      if (isApiError(error) && error.code === "DUPLICATE_PHONE") {
        setServerErrors({ phone: error.message });
        return;
      }
      const fields = toFieldErrors(error);
      if (Object.keys(fields).length > 0) setServerErrors(fields);
      else toast.error(error.message);
    };
    if (edited) update.mutate(values, { onSuccess: () => done("Shop updated"), onError: fail });
    else create.mutate(values, { onSuccess: () => done("Shop added"), onError: fail });
  };

  return (
    <div className="flex flex-col gap-4">
      {shopsQuery.isSuccess && <ShopsSummary shops={shops} />}
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search shops"
            placeholder="Search by name, area or phone"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="xl:w-52">
          <Select
            aria-label="Filter by dues"
            value={dues}
            onChange={(event) => setUrlParam("dues", event.target.value, "all")}
          >
            <option value="all">All shops</option>
            <option value="overdue">Overdue</option>
            <option value="due">Unpaid</option>
            <option value="over">Over credit limit</option>
            <option value="balance">Has balance</option>
          </Select>
        </div>
        {canAdd && (
          <Button onClick={() => setFormTarget("add")}>
            <Plus aria-hidden="true" />
            Add shop
          </Button>
        )}
      </div>

      {shopsQuery.isSuccess && (
        <p className="text-body-sm text-muted" aria-live="polite">
          Showing {shops.length} of {total} shops
        </p>
      )}

      <div className="overflow-x-auto rounded-md border border-hairline bg-canvas">
        {shopsQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
        {shopsQuery.isError &&
          (isApiError(shopsQuery.error) && shopsQuery.error.kind === "forbidden" ? (
            <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
          ) : (
            <ErrorState message={shopsQuery.error.message} onRetry={() => shopsQuery.refetch()} />
          ))}
        {shopsQuery.isSuccess &&
          (shops.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No shops match your filters"
              description="Try a different search or clear the filters."
              action={
                <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <ShopsTable
              shops={shops}
              companySlug={companySlug}
              canEdit={canEdit}
              onEdit={setFormTarget}
            />
          ))}
        {shopsQuery.isSuccess && (
          <InfiniteScrollFooter
            shown={shops.length}
            total={total}
            onLoadMore={() => {
              if (shopsQuery.hasNextPage && !shopsQuery.isFetchingNextPage) {
                void shopsQuery.fetchNextPage();
              }
            }}
          />
        )}
      </div>

      <ShopFormDialog
        open={formTarget !== null}
        shop={edited}
        warehouses={membership.warehouses}
        canSetCredit={canEdit}
        saving={create.isPending || update.isPending}
        serverErrors={serverErrors}
        onSave={handleSave}
        onClose={closeForm}
      />
    </div>
  );
}
