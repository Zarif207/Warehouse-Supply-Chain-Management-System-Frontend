"use client";

import { ErrorState } from "@/components/ErrorState";

type TWorkspaceErrorProps = {
  error: unknown;
  retry: () => void;
};

// Catches a crash in any workspace page. The sidebar and topbar stay on screen.
export default function WorkspaceError(props: TWorkspaceErrorProps) {
  const { retry } = props;
  return <ErrorState onRetry={retry} />;
}
