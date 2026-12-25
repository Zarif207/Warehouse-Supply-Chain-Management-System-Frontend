import { Grid3x3 } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { BaseImage } from "@/components/reusable-components/images/BaseImage";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import type { TWarehouse } from "../warehouses.types";

type TWarehouseBannerProps = { warehouse: TWarehouse; base: string };

const banner =
  "dot-ground flex flex-col gap-6 rounded-lg p-6 text-on-primary sm:p-9 lg:flex-row lg:items-center lg:justify-between";

export function WarehouseBanner(props: TWarehouseBannerProps) {
  const { warehouse, base } = props;
  const managers = warehouse.managers.map((manager) => manager.name).join(", ");
  const place = warehouse.address ?? warehouse.city ?? "";

  return (
    <section className={banner}>
      <div className="flex min-w-0 flex-col items-start gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-xl break-words">{warehouse.name}</h1>
            <span className="rounded-sm bg-on-primary/15 px-2.5 py-1 text-caption">
              {warehouse.code}
            </span>
          </div>
          <p className="text-body-md break-words text-hairline">
            {place}
            {managers ? `. Managed by ${managers}.` : ". No manager yet."}
          </p>
        </div>
        <Button asChild className="w-full sm:w-auto">
          <Link href={`${base}/warehouses/${warehouse.id}/map?mode=edit`}>
            <Grid3x3 aria-hidden="true" />
            Add shelves
          </Link>
        </Button>
      </div>

      <dl className="flex flex-wrap gap-x-9 gap-y-4">
        <div className="flex flex-col-reverse">
          <dt className="text-body-sm text-hairline">shelves in use</dt>
          <dd className="text-display-xl tabular-nums">
            {formatCount(warehouse.shelvesUsed)} of {formatCount(warehouse.shelvesTotal)}
          </dd>
        </div>
        <div className="flex flex-col-reverse">
          <dt className="text-body-sm text-hairline">in stock</dt>
          <dd className="text-display-xl tabular-nums">{formatMoney(warehouse.stockValue)}</dd>
        </div>
      </dl>

      <BaseImage
        src="/website/overview.svg"
        alt=""
        sizes="260px"
        unoptimized
        loading="eager"
        className="hidden h-40 w-64 shrink-0 bg-transparent xl:block"
        imageClassName="object-contain"
      />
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
