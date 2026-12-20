import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { demoToday, getDemoActivity } from "./activity.demo";
import { ActivitySection } from "./sections/ActivitySection";

type TActivityHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ActivityHomeLayout(props: TActivityHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<ActivitySkeleton />}>
      <ActivityContent params={params} />
    </Suspense>
  );
}

async function ActivityContent(props: TActivityHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const { role } = placeholderSession;

  if (role === "staff") return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;

  return <ActivitySection entries={getDemoActivity(role)} today={demoToday} />;
}

function ActivitySkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full max-w-xl" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
