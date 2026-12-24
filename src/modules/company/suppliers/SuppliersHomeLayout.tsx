"use client";

import { Suspense, use } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { SuppliersSection } from "./sections/SuppliersSection";

type TSuppliersHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function SuppliersHomeLayout(props: TSuppliersHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<SuppliersSkeleton />}>
      <SuppliersContent params={params} />
    </Suspense>
  );
}

function SuppliersContent(props: TSuppliersHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Suppliers"
        description="You owe only for good pieces received, minus debit notes and payments"
      />
      <SuppliersSection companySlug={companySlug} canEdit={role !== "staff"} />
    </div>
  );
}

function SuppliersSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
