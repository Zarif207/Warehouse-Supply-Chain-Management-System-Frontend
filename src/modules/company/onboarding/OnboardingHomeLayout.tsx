import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Logo } from "@/components/Logo";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { OnboardingSection } from "./sections/OnboardingSection";

type TOnboardingHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

// First steps after registration. The page has no sidebar, because the workspace is still empty.
export function OnboardingHomeLayout(props: TOnboardingHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex min-h-dvh flex-col bg-surface-soft">
      <Suspense fallback={<OnboardingSkeleton />}>
        <OnboardingContent params={params} />
      </Suspense>
    </div>
  );
}

async function OnboardingContent(props: TOnboardingHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const base = `/workspace/${companySlug}`;
  const { role, companies } = placeholderSession;
  const companyName = companies.find((company) => company.slug === companySlug)?.name ?? "";

  if (role !== "owner") {
    return <AccessDenied className="m-auto" backHref={`${base}/dashboard`} />;
  }

  return <OnboardingSection companyName={companyName} base={base} />;
}

function OnboardingSkeleton() {
  return (
    <>
      <div className="flex h-16 items-center border-b border-hairline bg-canvas px-4 sm:px-8">
        <Logo />
      </div>
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-8" aria-hidden="true">
        <Skeleton className="h-96 w-full" />
      </div>
    </>
  );
}
