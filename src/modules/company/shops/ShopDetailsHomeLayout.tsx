"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ShopDetailsSection } from "./sections/ShopDetailsSection";
import { getShopLedger } from "./shop-ledger";
import { demoShops, getDemoShop } from "./shops.demo";

type TShopDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; shopId: string }>;
};

export function ShopDetailsHomeLayout(props: TShopDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TShopDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, shopId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role, permissions } = useWorkspaceSession();

  const canView = role !== "staff" || permissions.includes("take-sales-orders");
  if (!canView) {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  const shop = getDemoShop(shopId);
  if (!shop) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`${base}/customers`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Shops and dues
      </Link>
      <ShopDetailsSection
        initialShop={shop}
        ledger={getShopLedger(shop)}
        companySlug={companySlug}
        // Only the owner and managers change the credit terms of a shop.
        canEdit={role !== "staff"}
        otherPhones={demoShops.filter((item) => item.id !== shop.id).map((item) => item.phone)}
      />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
