"use client";

import { Plus } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { AutoLoadMore } from "@/components/AutoLoadMore";
import { FilterChips } from "@/components/data-table/FilterChips";
import { ListState } from "@/components/data-table/ListState";
import { SearchField } from "@/components/data-table/SearchField";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { NewSupplierDrawer } from "./sections/NewSupplierDrawer";
import { SupplierCards, SupplierCardsSkeleton } from "./sections/SupplierCards";
import { useSuppliers } from "./services/suppliers.service.hooks";

type TSuppliersHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function SuppliersHomeLayout(props: TSuppliersHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<SupplierCardsSkeleton />}>
        <SuppliersContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// Each chip is one question to the server.
const chips = [
  { value: "", label: "All" },
  { value: "owed", label: "We owe" },
  { value: "portal", label: "Use the portal" },
  { value: "phone", label: "By phone" },
];

function SuppliersContent(props: TSuppliersHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const list = useListParams(["show"]);
  const show = list.values.show;
  const query = useSuppliers(
    {
      query: list.search,
      access: show === "portal" || show === "phone" ? show : "all",
      owing: show === "owed" ? "owed" : "all",
    },
    role !== "staff",
  );
  const [isAdding, setAdding] = useState(false);
  const base = `/workspace/${companySlug}`;

  if (role === "staff") {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  const rows = query.data?.pages.flatMap((page) => page.data) ?? [];
  const startAdding = () => setAdding(true);

  return (
    <>
      <PageHeader
        title="Suppliers"
        actions={
          <BaseButton onClick={startAdding}>
            <Plus aria-hidden="true" />
            New supplier
          </BaseButton>
        }
      />
      <Panel className="flex flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <FilterChips
          chips={chips}
          value={show}
          onChange={(value) => list.set("show", value)}
          label="Which suppliers"
        />
        <SearchField
          value={list.search}
          onSearch={(value) => list.set("search", value)}
          placeholder="Supplier, person or phone"
          className="w-full lg:w-80"
        />
      </Panel>
      <ListState
        query={query}
        rows={rows}
        isFramed
        isFiltered={list.isFiltered}
        onClearFilters={list.clear}
        deniedHref={`${base}/dashboard`}
        skeleton={<SupplierCardsSkeleton />}
        empty={
          <EmptyState
            art="/website/warehouses.svg"
            title="No suppliers yet"
            description="Add the first one to order goods."
            action={<BaseButton onClick={startAdding}>New supplier</BaseButton>}
          />
        }
      >
        <SupplierCards suppliers={rows} base={base} />
        <AutoLoadMore
          hasMore={query.hasNextPage}
          isLoading={query.isFetchingNextPage}
          isFailed={query.isFetchNextPageError}
          onLoad={query.fetchNextPage}
          skeleton={<SupplierCardsSkeleton count={4} />}
        />
      </ListState>
      <NewSupplierDrawer isOpen={isAdding} onClose={() => setAdding(false)} />
    </>
  );
}
