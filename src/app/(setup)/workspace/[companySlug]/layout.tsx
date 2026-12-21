import { Suspense, type ReactNode } from "react";
import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";
import {
  SessionSkeleton,
  WorkspaceSessionProvider,
} from "@/modules/company/workspace-shell/WorkspaceSessionProvider";

type SetupLayoutProps = {
  children: ReactNode;
};

// The setup pages have no sidebar, but they still need the signed-in session and the query cache.
export default function SetupLayout(props: SetupLayoutProps) {
  const { children } = props;
  return (
    <QueryProvider>
      <Suspense fallback={<SessionSkeleton />}>
        <WorkspaceSessionProvider>{children}</WorkspaceSessionProvider>
      </Suspense>
    </QueryProvider>
  );
}
