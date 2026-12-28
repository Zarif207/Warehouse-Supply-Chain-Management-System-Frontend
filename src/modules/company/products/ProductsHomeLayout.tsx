"use client";

import { Plus } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AutoLoadMore } from "@/components/AutoLoadMore";
import { FilterChips } from "@/components/data-table/FilterChips";
import { ListState } from "@/components/data-table/ListState";
import { SearchField } from "@/components/data-table/SearchField";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { NewProductDrawer } from "./sections/NewProductDrawer";
import { ProductCards, ProductCardsSkeleton } from "./sections/ProductCards";
import { useProducts } from "./services/products.service.hooks";

type TProductsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ProductsHomeLayout(props: TProductsHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<ProductCardsSkeleton />}>
        <ProductsContent params={params} />
      </Suspense>
    </PageBody>
  );
}

const chips = [
  { value: "", label: "All" },
  { value: "low", label: "Low" },
  { value: "out", label: "Out" },
  { value: "inactive", label: "Inactive" },
];

function ProductsContent(props: TProductsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const list = useListParams(["show"]);
  const show = list.values.show;
  const query = useProducts({
    query: list.search,
    status: show === "inactive" ? "inactive" : "active",
    stock: show === "low" || show === "out" ? show : "all",
  });
  const [isAdding, setAdding] = useState(false);
  const canAdd = role !== "staff";
  const startAdding = () => setAdding(true);
  const rows = query.data?.pages.flatMap((page) => page.data) ?? [];
  // The chosen chip says how many it holds.
  const total = query.data?.pages[0]?.meta?.total;
  const counted = chips.map((chip) =>
    chip.value === show && !list.search ? { ...chip, count: total } : chip,
  );

  return (
    <>
      <PageHeader
        title="Products"
        actions={
          <>
            <SearchField
              value={list.search}
              onSearch={(value) => list.set("search", value)}
              placeholder="Name, SKU or barcode"
              className="w-full sm:w-80"
            />
            <ShowIf condition={canAdd}>
              <BaseButton className="hidden md:inline-flex" onClick={startAdding}>
                <Plus aria-hidden="true" />
                Add a product
              </BaseButton>
            </ShowIf>
          </>
        }
      />
      <Panel className="px-4 py-3 sm:px-6">
        <FilterChips
          chips={counted}
          value={show}
          onChange={(value) => list.set("show", value)}
          label="Which products"
        />
      </Panel>
      <ListState
        query={query}
        rows={rows}
        isFramed
        isFiltered={list.isFiltered}
        onClearFilters={list.clear}
        deniedHref={`/workspace/${companySlug}/dashboard`}
        skeleton={<ProductCardsSkeleton />}
        empty={
          <EmptyState
            art="/website/warehouses.svg"
            title={canAdd ? "Add your first product" : "No product yet"}
            description="Everything you buy and sell is counted in pieces."
            action={
              canAdd ? <BaseButton onClick={startAdding}>Add a product</BaseButton> : undefined
            }
          />
        }
      >
        <ProductCards products={rows} base={`/workspace/${companySlug}`} />
        <AutoLoadMore
          hasMore={query.hasNextPage}
          isLoading={query.isFetchingNextPage}
          isFailed={query.isFetchNextPageError}
          onLoad={query.fetchNextPage}
          skeleton={<ProductCardsSkeleton count={5} />}
        />
      </ListState>
      <ShowIf condition={canAdd}>
        {/* On a phone the main action waits above the bottom menu. */}
        <div className="sticky bottom-16 z-20 -mx-4 border-t border-hairline bg-canvas px-4 py-3 sm:-mx-8 sm:px-8 md:hidden">
          <BaseButton className="w-full" onClick={startAdding}>
            <Plus aria-hidden="true" />
            Add a product
          </BaseButton>
        </div>
        <NewProductDrawer isOpen={isAdding} onClose={() => setAdding(false)} />
      </ShowIf>
    </>
  );
}
