"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { ShopArt } from "@/components/art/ShopArt";
import { SearchField } from "@/components/data-table/SearchField";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { compareMoney, formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import { useShopChoices } from "../services/sales-orders.service.hooks";

type TShopDrawerProps = {
  isOpen: boolean;
  chosenId: string;
  onClose: () => void;
  onChoose: (shopId: string) => void;
};

export function ShopDrawer(props: TShopDrawerProps) {
  const { isOpen, chosenId, onClose, onChoose } = props;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="shops">
      <Drawer.Page id="shops" title="Which shop is it for?">
        <ShopList chosenId={chosenId} onChoose={onChoose} />
      </Drawer.Page>
    </Drawer>
  );
}

export function ShopList(
  props: Pick<TShopDrawerProps, "chosenId" | "onChoose"> & { isGrid?: boolean },
) {
  const { chosenId, onChoose, isGrid = false } = props;
  const [term, setTerm] = useState("");
  const shops = useShopChoices(term);
  const open = (shops.data ?? []).filter((shop) => shop.isActive);

  const Frame = isGrid ? "div" : Drawer.Body;
  return (
    <Frame>
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        {isGrid ? <h2 className="text-title-md">Your shops</h2> : null}
        <SearchField
          value={term}
          onSearch={setTerm}
          placeholder="Shop name or phone"
          className={isGrid ? "sm:w-72" : "w-full"}
        />
      </div>
      {shops.error ? (
        <ErrorState error={shops.error} onRetry={() => shops.refetch()} />
      ) : (
        <CustomSuspense
          isLoading={shops.isPending}
          fallback={
            <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading shops">
              {Array.from({ length: 6 }, (_, index) => (
                <Skeleton key={index} className="h-16 w-full rounded-md" />
              ))}
            </div>
          }
        >
          <NoResultFoundWrapper
            data={open}
            fallback={
              <EmptyState
                title={term ? "No shop found" : "No shops yet"}
                description={term ? "Try another word." : "Add a shop first."}
              />
            }
          >
            <ul
              className={cn("gap-3", isGrid ? "grid grid-cols-2 lg:grid-cols-4" : "flex flex-col")}
            >
              {open.map((shop) => (
                <li key={shop.id}>
                  <button
                    type="button"
                    aria-pressed={shop.id === chosenId}
                    onClick={() => onChoose(shop.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3 rounded-md p-3 shadow-card hover:bg-surface-soft",
                      isGrid
                        ? cn("h-full flex-col p-5 text-center", toneOf(shop.name).ground)
                        : "text-left",
                      shop.id === chosenId && "bg-primary-soft text-primary-text",
                    )}
                  >
                    {isGrid ? (
                      <ShopArt awning={toneOf(shop.name).art} className="w-full max-w-52" />
                    ) : (
                      <Avatar
                        name={shop.name}
                        className={cn(toneOf(shop.name).ground, toneOf(shop.name).art)}
                      />
                    )}
                    <span className="w-full min-w-0 flex-1">
                      <span
                        className={cn("block text-title-sm font-semibold", !isGrid && "truncate")}
                      >
                        {shop.name}
                      </span>
                      <span className={cn("block text-body-sm text-muted", !isGrid && "truncate")}>
                        {[shop.area, shop.phone].filter(Boolean).join(", ")}
                      </span>
                    </span>
                    <ShowIf condition={isGrid || compareMoney(shop.due, "0") > 0}>
                      <span className="text-caption-sm text-muted tabular-nums">
                        {compareMoney(shop.due, "0") > 0
                          ? `Owes ${formatMoney(shop.due)}`
                          : "Owes nothing"}
                      </span>
                    </ShowIf>
                    <ShowIf condition={!isGrid && shop.id === chosenId}>
                      <Check className="size-4 text-primary" />
                    </ShowIf>
                  </button>
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </Frame>
  );
}
