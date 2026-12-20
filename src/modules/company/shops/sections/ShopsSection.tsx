"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { isOverdue, isOverLimit } from "../shop-credit";
import { defaultPaymentDays, type TShop, type TShopFormValues } from "../shops.types";
import { ShopFormDialog } from "./ShopFormDialog";
import { ShopsTable } from "./ShopsTable";

type TShopsSectionProps = {
  initialShops: TShop[];
  companySlug: string;
  // Owner, manager and an SR (staff with the sales permission) can add shops.
  canAdd: boolean;
  // Only the owner and managers can edit a shop or set its credit terms.
  canEdit: boolean;
};

// null: closed, "add": new shop, otherwise the shop being edited.
type TFormTarget = "add" | TShop | null;

export function ShopsSection(props: TShopsSectionProps) {
  const { initialShops, companySlug, canAdd, canEdit } = props;
  const searchParams = useSearchParams();
  const [shops, setShops] = useState(initialShops);
  const [formTarget, setFormTarget] = useState<TFormTarget>(null);

  const query = searchParams.get("q") ?? "";
  const dues = searchParams.get("dues") ?? "all";
  const visible = filterShops(shops, { query, dues });
  const { count, showMore } = useVisibleCount(searchParams.toString());
  const edited = formTarget !== null && formTarget !== "add" ? formTarget : null;
  const otherPhones = shops.filter((shop) => shop.id !== edited?.id).map((shop) => shop.phone);

  const handleSave = (values: TShopFormValues) => {
    if (edited) {
      setShops((current) =>
        current.map((item) => (item.id === edited.id ? { ...item, ...values } : item)),
      );
    } else {
      // An SR cannot set credit terms, so the form sends the defaults: no credit, 15 days.
      const created: TShop = {
        ...values,
        paymentDays: values.paymentDays || defaultPaymentDays,
        id: `c-${Date.now()}`,
        due: 0,
        balance: 0,
        salesRep: "Not assigned",
        oldestUnpaidDays: null,
      };
      setShops((current) => [created, ...current]);
    }
    toast.success(edited ? "Shop updated" : "Shop added", { description: values.name });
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
            <option value="all">All shops · {shops.length}</option>
            <option value="overdue">Overdue · {shops.filter(isOverdue).length}</option>
            <option value="due">Unpaid · {shops.filter((shop) => shop.due > 0).length}</option>
            <option value="over">Over credit limit · {shops.filter(isOverLimit).length}</option>
            <option value="balance">
              Has balance · {shops.filter((shop) => shop.balance > 0).length}
            </option>
          </Select>
        </div>
        {canAdd && (
          <Button onClick={() => setFormTarget("add")}>
            <Plus aria-hidden="true" />
            Add shop
          </Button>
        )}
      </div>

      <p className="text-body-sm text-muted" aria-live="polite">
        Showing {visible.length} of {shops.length} shops
      </p>

      <div className="overflow-x-auto rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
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
            shops={visible.slice(0, count)}
            companySlug={companySlug}
            canEdit={canEdit}
            onEdit={setFormTarget}
          />
        )}
        <InfiniteScrollFooter
          shown={Math.min(count, visible.length)}
          total={visible.length}
          onLoadMore={showMore}
        />
      </div>

      <ShopFormDialog
        open={formTarget !== null}
        shop={edited}
        otherPhones={otherPhones}
        canSetCredit={canEdit}
        onSave={handleSave}
        onClose={() => setFormTarget(null)}
      />
    </div>
  );
}

type TFilters = { query: string; dues: string };

function filterShops(shops: TShop[], filters: TFilters) {
  const { query, dues } = filters;
  const needle = query.trim().toLowerCase();

  return shops.filter((shop) => {
    if (dues === "due" && shop.due === 0) return false;
    if (dues === "over" && !isOverLimit(shop)) return false;
    if (dues === "overdue" && !isOverdue(shop)) return false;
    if (dues === "balance" && shop.balance === 0) return false;
    if (!needle) return true;
    return [shop.name, shop.area, shop.phone, shop.contactPerson].some((value) =>
      value.toLowerCase().includes(needle),
    );
  });
}
