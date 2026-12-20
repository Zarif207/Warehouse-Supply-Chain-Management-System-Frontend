import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { getHelpAnswers } from "./help-answers";
import { getDemoReports } from "./help.demo";
import { HelpSection } from "./sections/HelpSection";

type THelpHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function HelpHomeLayout(props: THelpHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<HelpSkeleton />}>
      <HelpContent params={params} />
    </Suspense>
  );
}

// Every role can use help, also after the trial or the plan has ended.
async function HelpContent(props: THelpHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const { role, userName, companies } = placeholderSession;
  const companyName = companies.find((company) => company.slug === companySlug)?.name ?? "";

  return (
    <HelpSection
      answers={getHelpAnswers(role)}
      initialReports={getDemoReports(role, userName, companyName)}
      userName={userName}
      companyName={companyName}
      isOwner={role === "owner"}
    />
  );
}

function HelpSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full max-w-xl" />
      <Skeleton className="h-72 w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
