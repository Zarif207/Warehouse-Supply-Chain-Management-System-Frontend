import { PageHeader } from "@/components/PageHeader";
import { portalSession } from "../portal-session";
import { demoPortalCompanies, demoPortalDebitNotes, demoPortalOrders } from "../portal.demo";
import { PortalPaymentsSection } from "./sections/PortalPaymentsSection";

export function PortalPaymentsHomeLayout() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Payments"
        description="The company pays only for good pieces, minus debit notes and payments already made."
      />
      <PortalPaymentsSection
        orders={demoPortalOrders}
        debitNotes={demoPortalDebitNotes}
        companies={demoPortalCompanies}
        supplierName={portalSession.supplierName}
      />
    </div>
  );
}
