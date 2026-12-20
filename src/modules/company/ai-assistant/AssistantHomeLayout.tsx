import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { getDemoAssistant } from "./assistant.demo";
import { AssistantSection } from "./sections/AssistantSection";

type TAssistantHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function AssistantHomeLayout(props: TAssistantHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<AssistantSkeleton />}>
      <AssistantContent params={params} />
    </Suspense>
  );
}

async function AssistantContent(props: TAssistantHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const base = `/workspace/${companySlug}`;
  const { role } = placeholderSession;

  // Owner and manager only. The backend enforces this too.
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;

  return <AssistantSection data={getDemoAssistant(role)} base={base} />;
}

function AssistantSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full max-w-xl" />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    </div>
  );
}
