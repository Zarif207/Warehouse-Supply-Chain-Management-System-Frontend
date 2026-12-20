"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { formatBdt } from "@/lib/formatNumber";
import { setUrlParam } from "@/lib/urlFilters";
import {
  countDrafts,
  getDueTotal,
  getGoodsValue,
  openingTabs,
  toOpeningTab,
} from "../opening-balances-form";
import type { TOpeningData, TOpeningDue, TOpeningGoods } from "../opening-balances.types";
import { ConfirmOpeningDialog } from "./ConfirmOpeningDialog";
import { DueFormDialog } from "./DueFormDialog";
import { DueTable } from "./DueTable";
import { GoodsFormDialog } from "./GoodsFormDialog";
import { GoodsTable } from "./GoodsTable";

type TOpeningBalancesSectionProps = {
  data: TOpeningData;
};

// The user fills three lists and then saves them together as "Opening". Saved rows are locked: later
// changes go through receiving, sales, returns, transfers and stock counts.
export function OpeningBalancesSection(props: TOpeningBalancesSectionProps) {
  const { data } = props;
  const tab = toOpeningTab(useSearchParams().get("tab"));
  const [goods, setGoods] = useState<TOpeningGoods[]>([]);
  const [shopDues, setShopDues] = useState<TOpeningDue[]>([]);
  const [supplierDues, setSupplierDues] = useState<TOpeningDue[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const draftCount = countDrafts([...goods, ...shopDues, ...supplierDues]);
  const isShops = tab === "shops";
  const dues = isShops ? shopDues : supplierDues;
  const setDues = isShops ? setShopDues : setSupplierDues;
  const parties = (isShops ? data.shops : data.suppliers).filter(
    (party) => !dues.some((due) => due.partyId === party.id),
  );
  const partyLabel = isShops ? "shop" : "supplier";
  const counts = { goods: goods.length, shops: shopDues.length, suppliers: supplierDues.length };

  const saveAll = () => {
    setGoods((current) => current.map((item) => ({ ...item, state: "opening" })));
    setShopDues((current) => current.map((item) => ({ ...item, state: "opening" })));
    setSupplierDues((current) => current.map((item) => ({ ...item, state: "opening" })));
    setIsConfirming(false);
    toast.success(`${draftCount} ${draftCount === 1 ? "entry" : "entries"} saved as Opening.`);
  };

  const addButton = (
    <Button
      variant="secondary"
      size="sm"
      disabled={tab !== "goods" && parties.length === 0}
      onClick={() => setIsAdding(true)}
    >
      {tab === "goods" ? "Add goods" : `Add ${partyLabel}`}
    </Button>
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Opening stock and dues"
        description="What you already had before you started here. It is saved as Opening, apart from new purchases and sales."
        actions={
          <Button disabled={draftCount === 0} onClick={() => setIsConfirming(true)}>
            Save as Opening{draftCount > 0 && ` (${draftCount})`}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Goods"
          value={formatBdt(getGoodsValue(goods, data.today))}
          hint="At buying price, without expired goods"
        />
        <StatCard
          label="Shops owe us"
          value={formatBdt(getDueTotal(shopDues))}
          hint={`${shopDues.length} ${shopDues.length === 1 ? "shop" : "shops"}`}
        />
        <StatCard
          label="We owe suppliers"
          value={formatBdt(getDueTotal(supplierDues))}
          hint={`${supplierDues.length} ${supplierDues.length === 1 ? "supplier" : "suppliers"}`}
        />
      </div>

      <Card>
        <div className="flex flex-col gap-3 border-b border-hairline p-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Choose a list" className="flex flex-wrap gap-2">
            {openingTabs.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={item.value === tab}
                onClick={() => setUrlParam("tab", item.value, "goods")}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-caption",
                  item.value === tab
                    ? "border-ink bg-ink text-canvas"
                    : "border-hairline bg-canvas text-ink hover:border-ink",
                )}
              >
                {item.label} · {counts[item.value]}
              </button>
            ))}
          </div>
          <div className="shrink-0">{addButton}</div>
        </div>

        {tab === "goods" ? (
          <GoodsTable
            goods={goods}
            today={data.today}
            onRemove={(id) => setGoods((current) => current.filter((item) => item.id !== id))}
          />
        ) : (
          <DueTable
            dues={dues}
            partyLabel={partyLabel}
            onRemove={(id) => setDues((current) => current.filter((item) => item.id !== id))}
          />
        )}
      </Card>

      <GoodsFormDialog
        open={isAdding && tab === "goods"}
        data={data}
        goods={goods}
        onSave={(item) => {
          setGoods((current) => [...current, item]);
          setIsAdding(false);
        }}
        onClose={() => setIsAdding(false)}
      />
      <DueFormDialog
        open={isAdding && tab !== "goods"}
        partyLabel={partyLabel}
        parties={parties}
        onSave={(due) => {
          setDues((current) => [...current, due]);
          setIsAdding(false);
        }}
        onClose={() => setIsAdding(false)}
      />
      <ConfirmOpeningDialog
        open={isConfirming}
        count={draftCount}
        onConfirm={saveAll}
        onClose={() => setIsConfirming(false)}
      />
    </div>
  );
}
