import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { ShopsSection } from "./sections/ShopsSection";
import { ShopsSummary } from "./sections/ShopsSummary";
import { demoShops } from "./shops.demo";

export function ShopsHomeLayout() {
  const { role, permissions } = placeholderSession;
  const isManagement = role !== "staff";
  const canAdd = isManagement || permissions.includes("take-sales-orders");

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Shops and dues"
        description="Money that shops still have to pay. Orders can be delivered and still unpaid."
      />
      <ShopsSummary shops={demoShops} />
      <Suspense fallback={<ShopsSkeleton />}>
        <ShopsSection initialShops={demoShops} canAdd={canAdd} canEdit={isManagement} />
      </Suspense>
    </div>
  );
}

function ShopsSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
