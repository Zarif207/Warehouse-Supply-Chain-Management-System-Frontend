"use client";

import { ErrorState } from "@/components/ErrorState";

type TPlatformErrorProps = {
  error: unknown;
  retry: () => void;
};

// Catches a crash in any platform page. The sidebar and topbar stay on screen.
export default function PlatformError(props: TPlatformErrorProps) {
  const { retry } = props;
  return <ErrorState onRetry={retry} />;
}
