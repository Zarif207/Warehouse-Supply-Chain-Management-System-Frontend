import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { portalSession } from "../portal-session";
import { getDemoPortalOrder } from "../portal.demo";
import { PortalOrderDetailsSection } from "./sections/PortalOrderDetailsSection";

type TPortalOrderDetailsHomeLayoutProps = {
  params: Promise<{ purchaseOrderId: string }>;
};

export function PortalOrderDetailsHomeLayout(props: TPortalOrderDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

async function DetailsContent(props: TPortalOrderDetailsHomeLayoutProps) {
  const { params } = props;
  const { purchaseOrderId } = await params;
  // A supplier sees only the orders sent to them, so an unknown id is "not found".
  const order = getDemoPortalOrder(purchaseOrderId);
  if (!order) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/portal/purchase-orders"
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Purchase orders
      </Link>
      <PortalOrderDetailsSection
        initialOrder={order}
        today={portalSession.today}
        userName={portalSession.userName}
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
