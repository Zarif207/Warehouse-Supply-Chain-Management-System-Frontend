"use client";

import { PageHeader } from "@/components/PageHeader";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ScannerSection } from "./sections/ScannerSection";

export function ScannerHomeLayout() {
  const { activeCompany, role } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Scan"
        description="Scan or type a barcode to open the product. Scans for receiving and counting are kept on this phone until they are sent."
      />
      <ScannerSection
        companyId={activeCompany.id}
        base={`/workspace/${activeCompany.slug}`}
        canOpenProducts={role !== "staff"}
      />
    </div>
  );
}
