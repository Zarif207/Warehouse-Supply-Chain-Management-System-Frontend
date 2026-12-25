import { Phone } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { Avatar } from "@/components/Avatar";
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
const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export function SupplierCards(props: { suppliers: TSupplier[]; base: string }) {
  const { suppliers, base } = props;
  const used = suppliers.filter((supplier) => supplier.isActive);
  const unused = suppliers.filter((supplier) => !supplier.isActive);

  return (
    <div className="flex flex-col gap-4">
      <ul className={grid}>
        {used.map((supplier) => (
          <li key={supplier.id}>
            <SupplierCard supplier={supplier} base={base} />
          </li>
        ))}
      </ul>
      <ShowIf condition={unused.length > 0}>
        <p className="px-1 text-body-sm text-muted">
          {unused.length === 1 ? "1 supplier is" : `${unused.length} suppliers are`} not used now:{" "}
          {unused.map((supplier) => supplier.name).join(", ")}
        </p>
      </ShowIf>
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
      <div className="flex items-start justify-between gap-3">
        <Avatar name={name} className={cn("size-14 text-title-md", tone.ground, tone.art)} />
        <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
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
            className="flex size-9 items-center justify-center rounded-sm bg-surface-strong text-muted-soft"
          >
            <PackArt kind="box" className="size-7" />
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
            className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-hairline hover:border-ink"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </Panel>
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
