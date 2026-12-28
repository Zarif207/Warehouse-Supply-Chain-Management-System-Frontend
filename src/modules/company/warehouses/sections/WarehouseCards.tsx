import { Map as MapIcon, Plus } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ProgressBar } from "@/components/ProgressBar";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import type { TWarehouse } from "../warehouses.types";

type TWarehouseCardsProps = {
  warehouses: TWarehouse[];
  base: string;
  // Only the owner adds warehouses.
  onAdd?: () => void;
};

export function WarehouseCards(props: TWarehouseCardsProps) {
  const { warehouses, base, onAdd } = props;

  return (
    <div className="flex flex-col gap-5">
      <ul className="grid gap-5 lg:grid-cols-2">
        {warehouses.map((warehouse) => (
          <li key={warehouse.id}>
            <WarehouseCard warehouse={warehouse} base={base} />
          </li>
        ))}
      </ul>
      <ShowIf condition={onAdd !== undefined}>
        <button
          type="button"
          onClick={onAdd}
          className="flex w-full cursor-pointer items-center gap-4 rounded-md border border-dashed border-hairline p-5 text-left hover:bg-canvas sm:p-7"
        >
          <span className="flex size-13 shrink-0 items-center justify-center rounded-md bg-canvas">
            <Plus className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-title-sm font-semibold">Add another warehouse</span>
            <span className="text-body-sm text-muted">RCV and Q-01 are made for you.</span>
          </span>
        </button>
      </ShowIf>
    </div>
  );
}

function WarehouseCard(props: { warehouse: TWarehouse; base: string }) {
  const { warehouse, base } = props;
  const manager = warehouse.managers[0];
  const others = warehouse.managers.length - 1;

  return (
    <Panel className="flex h-full flex-col gap-5 p-5 sm:p-8">
      <div className="overflow-hidden rounded-md bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-4 px-5 pt-5">
          <div className="min-w-0 pb-3">
            <h2 className="text-display-lg break-words">{warehouse.name}</h2>
            <p className="text-body-sm">
              {warehouse.address ?? warehouse.city ?? "No address recorded"}
            </p>
            <p className="text-caption">
              {warehouse.code}
              {warehouse.isActive ? "" : " · Inactive"}
            </p>
          </div>
          <WarehouseArt name={warehouse.name} goods={[]} className="w-32 sm:w-44" />
        </div>
        <div className="road h-4" />
      </div>

      <div className="flex flex-col gap-3">
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-body-sm text-muted">Shelves in use</span>
          <span className="text-title-sm font-bold tabular-nums">
            {formatCount(warehouse.shelvesUsed)} of {formatCount(warehouse.shelvesTotal)}
          </span>
        </p>
        <ProgressBar
          value={warehouse.shelvesUsed}
          max={warehouse.shelvesTotal}
          label={`Shelves in use in ${warehouse.name}`}
          className="h-2.5"
        />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-hairline-soft pt-5">
        <p className="flex flex-col">
          <span className="text-body-sm text-muted">Stock value</span>
          <span className="text-display-lg font-bold tabular-nums">
            {formatMoney(warehouse.stockValue)}
          </span>
        </p>
        <div className="flex flex-col items-end gap-1">
          <span className="text-body-sm text-muted">Manager</span>
          {manager ? (
            <span className="flex items-center gap-2.5 text-body-md">
              <Avatar name={manager.name} className="size-8" />
              {manager.name}
              {others > 0 ? ` and ${others} more` : ""}
            </span>
          ) : (
            <span className="flex h-8 items-center text-body-md text-muted">None yet</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href={`${base}/warehouses/${warehouse.id}`}>Open</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href={`${base}/warehouses/${warehouse.id}/map`}>
            <MapIcon aria-hidden="true" />
            See the map
          </Link>
        </Button>
      </div>
    </Panel>
  );
}

export function WarehouseCardsSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-2" aria-busy="true" aria-label="Loading warehouses">
      {[0, 1].map((key) => (
        <Panel key={key} className="flex flex-col gap-5 p-5 sm:p-8">
          <div className="flex items-center gap-4">
            <Skeleton className="size-14" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-48 max-w-full" />
            </div>
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-12 w-28" />
        </Panel>
      ))}
    </div>
  );
}
