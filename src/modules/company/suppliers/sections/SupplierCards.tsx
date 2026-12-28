import { Phone } from "lucide-react";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { compareMoney, formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import { callHref, portalPills } from "../supplier-labels";
import type { TSupplier } from "../suppliers.types";

const PACKS_SHOWN = 4;
// Three across at most: four leave no room for the portal label beside the drawing.
const grid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3";

export function SupplierCards(props: { suppliers: TSupplier[]; base: string }) {
  const { suppliers, base } = props;
  return (
    <div className="flex flex-col gap-4">
      <ul className={grid}>
        {suppliers.map((supplier) => (
          <li key={supplier.id}>
            <SupplierCard supplier={supplier} base={base} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function SupplierCard(props: { supplier: TSupplier; base: string }) {
  const { supplier, base } = props;
  const { name, contactPerson, city, phone, productCount } = supplier;
  const pill = portalPills[supplier.portalStatus];
  const tone = toneOf(name);
  const owes = compareMoney(supplier.due, "0") > 0;
  const packs = Math.min(productCount, PACKS_SHOWN);

  return (
    <Panel className="relative flex h-full flex-col gap-4 p-5 transition-shadow hover:shadow-float motion-reduce:transition-none">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className={cn("rounded-md px-2 pt-2", tone.ground)}>
          <WarehouseArt name={name} goods={[]} className="w-32" />
        </div>
        <div className="flex flex-col items-end gap-1">
          <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
          {!supplier.isActive && <StatusPill tone="neutral">Not used now</StatusPill>}
        </div>
      </div>
      <div className="flex flex-col">
        {/* The whole card opens the supplier; the call button stays above it. */}
        <Link
          href={`${base}/suppliers/${supplier.id}`}
          className="text-title-md font-semibold break-words after:absolute after:inset-0 after:rounded-md"
        >
          {name}
        </Link>
        <span className="text-body-sm text-muted">
          {[contactPerson, city].filter(Boolean).join(", ") || "No contact person yet"}
        </span>
      </div>
      <div
        className="flex min-h-9 items-center gap-2"
        role="img"
        aria-label={productsText(productCount)}
      >
        {Array.from({ length: packs }, (_, index) => (
          <span
            key={index}
            className="flex size-9 items-center justify-center rounded-sm bg-surface-soft"
          >
            <PlainCarton />
          </span>
        ))}
        <ShowIf condition={productCount > PACKS_SHOWN}>
          <span className="text-body-sm text-muted">+{productCount - PACKS_SHOWN}</span>
        </ShowIf>
        <ShowIf condition={productCount === 0}>
          <span className="text-body-sm text-muted">No products yet</span>
        </ShowIf>
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 border-t border-hairline-soft pt-4">
        <div className="flex min-w-0 flex-col">
          <span className="text-caption-sm text-muted">We owe</span>
          <span className="text-title-sm font-semibold tabular-nums">
            {owes ? formatMoney(supplier.due) : "Nothing"}
          </span>
        </div>
        {phone ? (
          <a
            href={callHref(phone)}
            aria-label={`Call ${contactPerson ?? name}`}
            className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-hairline hover:border-primary"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </Panel>
  );
}

// The list says only how many products there are, so each one is a plain closed carton.
function PlainCarton() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-7">
      <rect x="8" y="14" width="32" height="28" rx="3" className="fill-pack-brown" opacity=".35" />
      <rect x="6" y="9" width="36" height="8" rx="2" className="fill-pack-brown" opacity=".55" />
      <rect x="21" y="9" width="6" height="17" className="fill-canvas" opacity=".85" />
    </svg>
  );
}

function productsText(count: number) {
  return count === 1 ? "1 product" : `${count} products`;
}

export function SupplierCardsSkeleton(props: { count?: number }) {
  const { count = 8 } = props;
  return (
    <ul className={grid} aria-busy="true" aria-label="Loading suppliers">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <Panel className="flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between">
              <Skeleton className="size-14 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-9 w-40" />
            <Skeleton className="h-12 w-full" />
          </Panel>
        </li>
      ))}
    </ul>
  );
}
