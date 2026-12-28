import { Grid3x3, Map as MapIcon } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import type { TWarehouse, TWarehouseMap } from "../warehouses.types";

type TWarehouseBannerProps = { warehouse: TWarehouse; base: string; map?: TWarehouseMap };

const banner =
  "flex flex-col gap-6 rounded-t-lg bg-primary p-6 text-on-primary sm:p-9 lg:flex-row lg:items-center lg:justify-between";

export function WarehouseBanner(props: TWarehouseBannerProps) {
  const { warehouse, base, map } = props;
  const managers = warehouse.managers.map((manager) => manager.name).join(", ");
  const place = warehouse.address ?? warehouse.city ?? "";

  return (
    <section className="overflow-hidden rounded-lg">
      <div className={banner}>
        <div className="flex min-w-0 flex-col items-start gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-display-xl break-words">{warehouse.name}</h1>
              <span className="rounded-sm bg-on-primary/15 px-2.5 py-1 text-caption">
                {warehouse.code}
              </span>
            </div>
            <p className="text-body-md break-words">
              {place}
              {managers ? `. Managed by ${managers}.` : ". No manager yet."}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild variant="secondary">
              <Link href={`${base}/warehouses/${warehouse.id}/map`}>
                <MapIcon aria-hidden="true" />
                Open the map
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href={`${base}/warehouses/${warehouse.id}/map?mode=edit`}>
                <Grid3x3 aria-hidden="true" />
                Add shelves
              </Link>
            </Button>
          </div>
        </div>

        <dl className="flex flex-wrap gap-x-9 gap-y-4">
          <div className="flex flex-col-reverse">
            <dt className="text-body-sm">pieces at RCV</dt>
            <dd className="text-display-xl">
              {map
                ? formatCount(map.specialLocations.find((l) => l.type === "RECEIVING")?.pieces ?? 0)
                : "Not loaded"}
            </dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="text-body-sm">pieces in quarantine</dt>
            <dd className="text-display-xl">
              {map
                ? formatCount(
                    map.specialLocations.find((l) => l.type === "QUARANTINE")?.pieces ?? 0,
                  )
                : "Not loaded"}
            </dd>
          </div>
        </dl>
        <WarehouseArt name={warehouse.name} goods={[]} className="w-36 xl:w-48" />
      </div>
      <div className="road h-4" />
      <dl className="grid gap-5 bg-canvas p-5 sm:grid-cols-2">
        <div>
          <dt className="text-body-sm text-muted">Shelves in use</dt>
          <dd className="text-display-lg">
            {formatCount(warehouse.shelvesUsed)} of {formatCount(warehouse.shelvesTotal)}
          </dd>
        </div>
        <div>
          <dt className="text-body-sm text-muted">Stock value</dt>
          <dd className="text-display-lg">{formatMoney(warehouse.stockValue)}</dd>
        </div>
      </dl>
    </section>
  );
}

export function WarehouseBannerSkeleton() {
  return (
    <div className={banner} aria-busy="true" aria-label="Loading the warehouse">
      <div className="flex flex-col gap-4">
        <Skeleton className="h-9 w-44 opacity-20" />
        <Skeleton className="h-5 w-72 max-w-full opacity-20" />
        <Skeleton className="h-12 w-36 opacity-20" />
      </div>
      <Skeleton className="h-14 w-64 max-w-full opacity-20" />
    </div>
  );
}
