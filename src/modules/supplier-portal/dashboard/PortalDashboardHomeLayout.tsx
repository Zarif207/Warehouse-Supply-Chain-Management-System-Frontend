import { PageHeader } from "@/components/PageHeader";
import { portalSession } from "../portal-session";
import { demoPortalDebitNotes, demoPortalCompanies, demoPortalOrders } from "../portal.demo";
import { PortalDashboardSection } from "./sections/PortalDashboardSection";

export function PortalDashboardHomeLayout() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description={`Welcome, ${portalSession.userName}. New orders, delivery dates and payments for ${portalSession.supplierName}.`}
      />
      <PortalDashboardSection
        orders={demoPortalOrders}
        debitNotes={demoPortalDebitNotes}
        companies={demoPortalCompanies}
        today={portalSession.today}
      />
    </div>
  );
}
