"use client";

import { PageHeader } from "@/components/PageHeader";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ScannerSection } from "./sections/ScannerSection";

export function ScannerHomeLayout() {
  const { activeCompany, role } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Scan" description="Find a product by its barcode or product code" />
      <ScannerSection
        companyId={activeCompany.id}
        base={`/workspace/${activeCompany.slug}`}
        canOpenProducts={role !== "staff"}
      />
    </div>
  );
}
