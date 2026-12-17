import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { SuppliersSection } from "./sections/SuppliersSection";
import { demoSuppliers } from "./suppliers.demo";

export function SuppliersHomeLayout() {
  const { role } = placeholderSession;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Suppliers"
        description={`${demoSuppliers.length} suppliers · you owe only for good pieces received, minus debit notes and payments`}
      />
      <Suspense fallback={<SuppliersSkeleton />}>
        <SuppliersSection initialSuppliers={demoSuppliers} canEdit={role !== "staff"} />
      </Suspense>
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
