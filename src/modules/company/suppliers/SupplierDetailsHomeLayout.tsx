"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { demoPurchaseOrders } from "@/modules/company/purchase-orders/purchase-orders.demo";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { SupplierDetailsSection } from "./sections/SupplierDetailsSection";
import { getSupplierLedger } from "./supplier-ledger.demo";
import { getDemoSupplier } from "./suppliers.demo";

type TSupplierDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; supplierId: string }>;
};

export function SupplierDetailsHomeLayout(props: TSupplierDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TSupplierDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, supplierId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role, userName } = useWorkspaceSession();

  // Suppliers and what is owed to them are for the owner and managers.
  if (role === "staff") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  const supplier = getDemoSupplier(supplierId);
  if (!supplier) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`${base}/suppliers`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Suppliers
      </Link>
      <SupplierDetailsSection
        initialSupplier={supplier}
        ledger={getSupplierLedger(supplier)}
        orders={demoPurchaseOrders.filter((order) => order.supplierName === supplier.name)}
        companySlug={companySlug}
        recordedBy={userName}
      />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-32" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
