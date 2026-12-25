"use client";

import { useState } from "react";
import { Avatar } from "@/components/Avatar";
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

function ShopList(props: Pick<TShopDrawerProps, "chosenId" | "onChoose">) {
  const { chosenId, onChoose } = props;
  const [term, setTerm] = useState("");
  const shops = useShopChoices(term);
  const open = (shops.data ?? []).filter((shop) => shop.isActive);

  return (
    <Drawer.Body>
      <SearchField value={term} onSearch={setTerm} placeholder="Shop name or phone" />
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
            <ul className="flex flex-col gap-2">
              {open.map((shop) => (
                <li key={shop.id}>
                  <button
                    type="button"
                    aria-pressed={shop.id === chosenId}
                    onClick={() => onChoose(shop.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3 rounded-md border p-3 text-left hover:border-ink",
                      shop.id === chosenId ? "border-ink ring-1 ring-ink" : "border-hairline",
                    )}
                  >
                    <Avatar
                      name={shop.name}
                      className={cn("size-11", toneOf(shop.name).ground, toneOf(shop.name).art)}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-title-sm font-semibold">
                        {shop.name}
                      </span>
                      <span className="block truncate text-body-sm text-muted">
                        {[shop.area, shop.phone].filter(Boolean).join(", ")}
                      </span>
                    </span>
                    <ShowIf condition={compareMoney(shop.due, "0") > 0}>
                      <span className="text-caption-sm text-muted tabular-nums">
                        Owes {formatMoney(shop.due)}
                      </span>
                    </ShowIf>
                  </button>
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </Drawer.Body>
  );
}
