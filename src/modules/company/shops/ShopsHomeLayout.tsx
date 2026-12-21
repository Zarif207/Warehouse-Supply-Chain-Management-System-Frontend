"use client";

import { Suspense, use } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ShopsSection } from "./sections/ShopsSection";

type TShopsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ShopsHomeLayout(props: TShopsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<ShopsSkeleton />}>
      <ShopsContent params={params} />
    </Suspense>
  );
}

function ShopsContent(props: TShopsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role, membership } = useWorkspaceSession();
  const isManagement = role !== "staff";
  // F6: staff add shops only when the owner gave them `canAddShops`; the sales rep flag is not enough.
  const canAdd = isManagement || membership.permissions.canAddShops;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Shops and dues"
        description="Money that shops still have to pay. Orders can be delivered and still unpaid."
      />
      <ShopsSection companySlug={companySlug} canAdd={canAdd} canEdit={isManagement} />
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
