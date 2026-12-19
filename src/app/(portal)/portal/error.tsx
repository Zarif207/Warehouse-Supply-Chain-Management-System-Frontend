"use client";

import { ErrorState } from "@/components/ErrorState";

type TPortalErrorProps = {
  error: unknown;
  retry: () => void;
};

// Catches a crash in any portal page. The top bar stays on screen.
export default function PortalError(props: TPortalErrorProps) {
  const { retry } = props;
  return <ErrorState onRetry={retry} />;
}
