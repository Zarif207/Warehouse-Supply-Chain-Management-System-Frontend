import { PageHeader } from "@/components/PageHeader";
import { getDemoPlatformDashboard } from "./platform-dashboard.demo";
import { PlatformStatCards } from "./sections/PlatformStatCards";
import { RecentCompaniesSection } from "./sections/RecentCompaniesSection";
import { SystemHealthSection } from "./sections/SystemHealthSection";

export function PlatformDashboardHomeLayout() {
  const data = getDemoPlatformDashboard();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description="Companies, plans and the health of the platform."
      />
      <PlatformStatCards data={data} />
      <div className="grid gap-8 xl:grid-cols-2">
        <RecentCompaniesSection companies={data.recentCompanies} />
        <SystemHealthSection checks={data.health} />
      </div>
    </div>
  );
}
