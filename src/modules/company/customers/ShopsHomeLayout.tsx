"use client";

import { Plus } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AutoLoadMore } from "@/components/AutoLoadMore";
import { FilterChips } from "@/components/data-table/FilterChips";
import { ListState } from "@/components/data-table/ListState";
import { SearchField } from "@/components/data-table/SearchField";
import { useListParams } from "@/components/data-table/useListParams";
import { StateFrame } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ShopFront } from "./art/ShopFront";
import type { TShopFilters } from "./customers.types";
import { ShopsDueBanner } from "./sections/ShopBanner";
import { NewShopDrawer } from "./sections/NewShopDrawer";
import { ShopCards, ShopCardsSkeleton, ShopLegend } from "./sections/ShopCards";
import { useShops } from "./services/customers.service.hooks";

type TShopsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ShopsHomeLayout(props: TShopsHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<ShopCardsSkeleton />}>
        <ShopsContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// Each chip is one question to the server.
const chips = [
  { value: "", label: "All" },
  { value: "due", label: "Owe money" },
  { value: "overdue", label: "Late" },
  { value: "over", label: "Over the limit" },
];

function ShopsContent(props: TShopsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role, membership, activeCompany } = useWorkspaceSession();
  const list = useListParams(["show"]);
  const show = (
    chips.some((chip) => chip.value === list.values.show) ? list.values.show : ""
  ) as TShopFilters["dues"];
  const query = useShops({ search: list.search, dues: show });
  const [isAdding, setAdding] = useState(false);
  const base = `/workspace/${companySlug}`;

  const rows = query.data?.pages.flatMap((page) => page.data) ?? [];
  const total = query.data?.pages[0]?.meta?.total ?? rows.length;
  const canAdd = role !== "staff" || membership.permissions.canAddShops;
  const startAdding = () => setAdding(true);
  // Nobody being late is good news, not a search that failed.
  const isNoneLate = show === "overdue" && !list.search;

  return (
    <>
      <PageHeader
        title="Shops and dues"
        description={activeCompany.name}
        actions={
          canAdd ? (
            <BaseButton onClick={startAdding}>
              <Plus aria-hidden="true" />
              New shop
            </BaseButton>
          ) : undefined
        }
      />
      <Panel className="overflow-hidden">
        <ShopsDueBanner
          shops={rows}
          complete={
            !show &&
            !list.search &&
            query.isSuccess &&
            !query.isPlaceholderData &&
            !query.hasNextPage &&
            rows.length === total
          }
        />
        <div className="flex flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <FilterChips
            chips={chips}
            value={show}
            onChange={(value) => list.set("show", value)}
            label="Which shops"
          />
          <SearchField
            value={list.search}
            onSearch={(value) => list.set("search", value)}
            placeholder="Shop, person or phone"
            className="w-full lg:w-80"
          />
        </div>
        <div className="px-4 pb-4 sm:px-5">
          <ListState
            query={query}
            rows={rows}
            isFramed
            isFiltered={list.isFiltered && !isNoneLate}
            onClearFilters={list.clear}
            deniedHref={`${base}/dashboard`}
            skeleton={<ShopCardsSkeleton />}
            empty={
              isNoneLate ? (
                <StateFrame
                  mark={
                    <ShopFront
                      name="No shop is late"
                      awning="fill-pack-green"
                      className="max-w-64"
                    />
                  }
                  title="No late bills today"
                  description="Every shop is inside its days to pay."
                  action={
                    <BaseButton variant="secondary" onClick={list.clear}>
                      Show all shops
                    </BaseButton>
                  }
                />
              ) : (
                <StateFrame
                  mark={<ShopFront name="Your first shop" className="max-w-48" />}
                  title="No shops yet"
                  description="Add the first shop to take an order."
                  action={
                    <ShowIf condition={canAdd}>
                      <BaseButton onClick={startAdding}>New shop</BaseButton>
                    </ShowIf>
                  }
                />
              )
            }
          >
            <div className="flex flex-col gap-5">
              <ShopCards shops={rows} base={base} />
              <AutoLoadMore
                hasMore={query.hasNextPage}
                isLoading={query.isFetchingNextPage}
                isFailed={query.isFetchNextPageError}
                onLoad={query.fetchNextPage}
                skeleton={<ShopCardsSkeleton count={4} />}
              />
              <ShopLegend shown={rows.length} total={total} />
            </div>
          </ListState>
        </div>
      </Panel>
      <ShowIf condition={canAdd}>
        <NewShopDrawer isOpen={isAdding} onClose={() => setAdding(false)} base={base} />
      </ShowIf>
    </>
  );
}
