import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { demoReturns } from "./returns.demo";
import { ReturnsSection } from "./sections/ReturnsSection";

type TReturnsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ReturnsHomeLayout(props: TReturnsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<ReturnsSkeleton />}>
      <ReturnsContent params={params} />
    </Suspense>
  );
}

async function ReturnsContent(props: TReturnsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const { role } = placeholderSession;

  // A manager checks returned pieces, so staff do not see this page.
  if (role === "staff") {
    return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Returns"
        description="Returned pieces wait in quarantine. A manager checks each one and decides: put back, dispose, or send back to the supplier."
      />
      <ReturnsSection initialReturns={demoReturns} />
    </div>
  );
}

function ReturnsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
