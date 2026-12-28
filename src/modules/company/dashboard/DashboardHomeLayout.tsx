"use client";

import { ErrorState } from "@/components/ErrorState";
import { PageBody } from "@/components/Panel";
import { SetupChecklistHomeLayout } from "@/modules/company/onboarding/SetupChecklistHomeLayout";
import { useSetupProgress } from "@/modules/company/onboarding/services/setup-progress.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { BoardGround } from "./art/BoardGround";
import { StaffHomeLayout } from "./sections/StaffHomeLayout";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { CompanyBoard } from "./sections/CompanyBoard";
import { useCompanyDashboard } from "./services/dashboard.service.hooks";

// The start page of owners and managers. An owner who has setup steps left sees the checklist here;
// staff see the next task and their own counts.
export function DashboardHomeLayout() {
  const { role } = useWorkspaceSession();
  return role === "staff" ? <StaffHomeLayout /> : <ManagementDashboard />;
}

function ManagementDashboard() {
  const { activeCompany, role, userName } = useWorkspaceSession();
  const setup = useSetupProgress({ isFresh: true });
  // Asked for together with the setup steps, so a finished company does not wait twice.
  const { figures, board } = useCompanyDashboard();
  const base = `/workspace/${activeCompany.slug}`;

  if (role === "owner" && !setup.isLoading && !setup.isFinished)
    return <SetupChecklistHomeLayout />;

  const failed = [figures, board].find((query) => query.isError && !query.data);
  if (failed) {
    return (
      <PageBody>
        <ErrorState
          error={failed.error}
          onRetry={() => {
            void figures.refetch();
            void board.refetch();
          }}
        />
      </PageBody>
    );
  }

  return (
    <PageBody>
      <BoardGround />
      {setup.isLoading || !figures.data || !board.data ? (
        <DashboardSkeleton />
      ) : (
        <CompanyBoard
          figures={figures.data}
          board={board.data}
          firstName={userName.split(" ")[0]}
          base={base}
          isUpdating={figures.isPlaceholderData || board.isPlaceholderData}
          isManager={role === "manager"}
        />
      )}
    </PageBody>
  );
}
