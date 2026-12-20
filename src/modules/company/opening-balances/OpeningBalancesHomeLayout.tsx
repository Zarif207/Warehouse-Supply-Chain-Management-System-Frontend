import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { getDemoOpeningData } from "./opening-balances.demo";
import { OpeningBalancesSection } from "./sections/OpeningBalancesSection";

type TOpeningBalancesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function OpeningBalancesHomeLayout(props: TOpeningBalancesHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<OpeningBalancesSkeleton />}>
      <OpeningBalancesContent params={params} />
    </Suspense>
  );
}

async function OpeningBalancesContent(props: TOpeningBalancesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const { role } = placeholderSession;

  if (role === "staff") return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;

  return <OpeningBalancesSection data={getDemoOpeningData(role)} />;
}

function OpeningBalancesSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full max-w-xl" />
      <div className="grid gap-4 sm:grid-cols-3">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
