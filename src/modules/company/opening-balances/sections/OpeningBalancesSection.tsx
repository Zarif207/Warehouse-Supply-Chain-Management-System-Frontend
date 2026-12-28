"use client";

import { Plus } from "lucide-react";
import { useState, type ReactNode } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { formatMoney } from "@/lib/money";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { countDrafts, getDueTotal, getGoodsValue } from "../opening-balances-form";
import type {
  TOpeningData,
  TOpeningDue,
  TOpeningGoods,
  TSaveCallbacks,
} from "../opening-balances.types";
import { useSaveOpening } from "../services/opening-balances.service.hooks";
import { ConfirmOpeningDialog } from "./ConfirmOpeningDialog";
import { DueFormDialog } from "./DueFormDialog";
import { DueList } from "./DueList";
import { GoodsFormDialog } from "./GoodsFormDialog";
import { GoodsList } from "./GoodsList";

type TList = "goods" | "shops" | "suppliers";

type TOpeningBalancesSectionProps = { companyName: string; data: TOpeningData };

export function OpeningBalancesSection(props: TOpeningBalancesSectionProps) {
  const { companyName, data } = props;
  const [goods, setGoods] = useState<TOpeningGoods[]>([]);
  const [shopDues, setShopDues] = useState<TOpeningDue[]>([]);
  const [supplierDues, setSupplierDues] = useState<TOpeningDue[]>([]);
  const [adding, setAdding] = useState<TList | null>(null);
  const [confirming, setConfirming] = useState(false);
  const draftCount = countDrafts([...goods, ...shopDues, ...supplierDues]);
  const shops = data.shops.filter((party) => !shopDues.some((due) => due.partyId === party.id));
  const suppliers = data.suppliers.filter(
    (party) => !supplierDues.some((due) => due.partyId === party.id),
  );
  const isShops = adding === "shops";
  const save = useSaveOpening();
  const markSaved = () => {
    setGoods((current) => current.map((item) => ({ ...item, state: "opening" })));
    setShopDues((current) => current.map((item) => ({ ...item, state: "opening" })));
    setSupplierDues((current) => current.map((item) => ({ ...item, state: "opening" })));
  };
  // One request with every draft. The rows turn into "Opening" only when the server saved them.
  const saveDrafts = (callbacks: TSaveCallbacks) =>
    save.mutate(
      {
        goods: goods.filter((item) => item.state === "draft"),
        shopDues: shopDues.filter((item) => item.state === "draft"),
        supplierDues: supplierDues.filter((item) => item.state === "draft"),
      },
      {
        onSuccess: (result) => {
          markSaved();
          callbacks.onSuccess(result);
        },
        onError: callbacks.onError,
      },
    );
  const lists = [
    { key: "goods", title: "Goods", total: getGoodsValue(goods, data.today), count: goods.length },
    { key: "shops", title: "Shops owe us", total: getDueTotal(shopDues), count: shopDues.length },
    {
      key: "suppliers",
      title: "We owe suppliers",
      total: getDueTotal(supplierDues),
      count: supplierDues.length,
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Opening stock and dues"
        description="What you already had before you started here."
        actions={
          <BaseButton disabled={!draftCount} onClick={() => setConfirming(true)}>
            Save as Opening{draftCount ? ` (${draftCount})` : ""}
          </BaseButton>
        }
      />
      <Panel className="overflow-hidden bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-4 px-5 pt-5">
          <dl className="grid flex-1 gap-4 pb-4 sm:grid-cols-3">
            {lists.map((list) => (
              <div key={list.key}>
                <dt className="text-title-sm">{list.title}</dt>
                <dd className="text-display-lg">{formatMoney(list.total)}</dd>
                <dd className="text-body-sm">
                  {list.count} {list.count === 1 ? "entry" : "entries"}
                </dd>
              </div>
            ))}
          </dl>
          <WarehouseArt name={companyName} goods={[]} className="w-24 sm:w-36" />
        </div>
        <div className="road h-4" />
      </Panel>
      <div className="grid gap-4 lg:grid-cols-3">
        <ListCard title="Goods" addLabel="Add goods" onAdd={() => setAdding("goods")}>
          <GoodsList
            goods={goods}
            today={data.today}
            onRemove={(id) => setGoods((current) => current.filter((item) => item.id !== id))}
          />
        </ListCard>
        <ListCard
          title="Shops owe us"
          addLabel="Add shop"
          isAddDisabled={!shops.length}
          onAdd={() => setAdding("shops")}
        >
          <DueList
            dues={shopDues}
            partyLabel="shop"
            onRemove={(id) => setShopDues((current) => current.filter((item) => item.id !== id))}
          />
        </ListCard>
        <ListCard
          title="We owe suppliers"
          addLabel="Add supplier"
          isAddDisabled={!suppliers.length}
          onAdd={() => setAdding("suppliers")}
        >
          <DueList
            dues={supplierDues}
            partyLabel="supplier"
            onRemove={(id) =>
              setSupplierDues((current) => current.filter((item) => item.id !== id))
            }
          />
        </ListCard>
      </div>
      <GoodsFormDialog
        open={adding === "goods"}
        data={data}
        goods={goods}
        onSave={(item) => {
          setGoods((current) => [...current, item]);
          setAdding(null);
        }}
        onClose={() => setAdding(null)}
      />
      <DueFormDialog
        open={adding === "shops" || adding === "suppliers"}
        partyLabel={isShops ? "shop" : "supplier"}
        parties={isShops ? shops : suppliers}
        onSave={(due) => {
          const setDues = isShops ? setShopDues : setSupplierDues;
          setDues((current) => [...current, due]);
          setAdding(null);
        }}
        onClose={() => setAdding(null)}
      />
      <ConfirmOpeningDialog
        open={confirming}
        count={draftCount}
        isSaving={save.isPending}
        onSave={saveDrafts}
        onClose={() => setConfirming(false)}
      />
    </div>
  );
}

type TListCardProps = {
  title: string;
  addLabel: string;
  isAddDisabled?: boolean;
  onAdd: () => void;
  children: ReactNode;
};

// One list in one card: the name on top, the rows, and the add button at the foot.
function ListCard(props: TListCardProps) {
  const { title, addLabel, isAddDisabled = false, onAdd, children } = props;
  return (
    <Panel className="flex flex-col">
      <h2 className="p-4 pb-2 text-title-md">{title}</h2>
      <div className="flex-1 px-4">{children}</div>
      <div className="border-t border-hairline-soft p-3">
        <BaseButton variant="secondary" size="sm" disabled={isAddDisabled} onClick={onAdd}>
          <Plus aria-hidden="true" />
          {addLabel}
        </BaseButton>
      </div>
    </Panel>
  );
}
