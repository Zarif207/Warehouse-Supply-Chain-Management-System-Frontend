"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { PurchaseOrdersSection } from "./sections/PurchaseOrdersSection";

type TPurchaseOrdersHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function PurchaseOrdersHomeLayout(props: TPurchaseOrdersHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<PurchaseOrdersSkeleton />}>
      <PurchaseOrdersContent params={params} />
    </Suspense>
  );
}

function PurchaseOrdersContent(props: TPurchaseOrdersHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();

  // Staff open accepted orders from their task list when goods arrive; the list is for owner and manager.
  if (role === "staff") {
    return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
  }

  return <PurchaseOrdersSection companySlug={companySlug} />;
}

function PurchaseOrdersSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
