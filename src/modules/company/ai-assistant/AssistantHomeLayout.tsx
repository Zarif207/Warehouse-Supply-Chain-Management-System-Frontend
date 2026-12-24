"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { AssistantSection } from "./sections/AssistantSection";
import { useAssistant, useAssistantHistory } from "./services/assistant.service.hooks";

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

function AssistantContent(props: TAssistantHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const base = `/workspace/${companySlug}`;
  // Owner and managers use the assistant; staff do not. The backend enforces this too.
  const isStaff = role === "staff";
  const assistantQuery = useAssistant(!isStaff);
  const historyQuery = useAssistantHistory(!isStaff);

  if (isStaff) return <AccessDenied backHref={`${base}/dashboard`} />;
  const error = assistantQuery.error ?? historyQuery.error;
  if (error) {
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return (
      <ErrorState
        message={error.message}
        onRetry={() => {
          void assistantQuery.refetch();
          void historyQuery.refetch();
        }}
      />
    );
  }
  const assistant = assistantQuery.data;
  const history = historyQuery.data;
  if (!assistant || !history) return <AssistantSkeleton />;

  return <AssistantSection assistant={assistant} history={history} base={base} />;
}

function AssistantSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <PageHeader title="Ask your warehouse" description="Ask about your stock in plain words." />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
