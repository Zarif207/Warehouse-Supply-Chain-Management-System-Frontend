import { PageBody } from "@/components/Panel";
import { PageHeader } from "@/components/PageHeader";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Link } from "@/components/navigation/Link";
import { formatWeekday, greetingInDhaka, todayInDhaka } from "@/lib/formatDate";
import { useWorkspaceSession } from "../../workspace-shell/WorkspaceSessionProvider";
import { useStaffDashboard } from "../services/dashboard.service.hooks";
import { StaffTasksSection } from "./StaffTasksSection";

export function StaffHomeLayout() {
  const { activeCompany, membership, userName } = useWorkspaceSession();
  const base = `/workspace/${activeCompany.slug}`;
  const dashboard = useStaffDashboard();
  const warehouses = membership.warehouses.map((warehouse) => warehouse.name).join(", ");

  return (
    <PageBody>
      <PageHeader
        title={`${greetingInDhaka()}, ${userName.split(" ")[0]}`}
        description={[formatWeekday(todayInDhaka()), warehouses].filter(Boolean).join(" · ")}
        actions={
          membership.permissions.isSalesRep ? (
            <BaseButton asChild>
              <Link href={`${base}/sales-orders/new`}>New order</Link>
            </BaseButton>
          ) : undefined
        }
      />
      <StaffTasksSection base={base} memberId={membership.id} dashboard={dashboard} />
    </PageBody>
  );
}
