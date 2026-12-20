import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { getDemoAlerts } from "./alerts.demo";
import { AlertsSection } from "./sections/AlertsSection";

type TAlertsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function AlertsHomeLayout(props: TAlertsHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Alerts"
        description="Problems that need you. An alert goes away when the problem is solved."
      />
      <Suspense fallback={<AlertsSkeleton />}>
        <AlertsContent params={params} />
      </Suspense>
    </div>
  );
}

async function AlertsContent(props: TAlertsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const base = `/workspace/${companySlug}`;
  const { role } = placeholderSession;

  // Staff get their work from Today's tasks. The backend enforces this too.
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;

  return <AlertsSection alerts={getDemoAlerts(role)} base={base} />;
}

function AlertsSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-10 w-full max-w-xl" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
