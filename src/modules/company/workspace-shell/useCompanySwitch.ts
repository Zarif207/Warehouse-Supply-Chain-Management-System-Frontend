"use client";

import { useMutation } from "@tanstack/react-query";
import { switchCompany } from "@/modules/shared/session/services/session.service";
import { getStartSegment, type TWorkspaceRole } from "./workspace-nav";

// Switches the active company and loads its start page fresh, so no value of the former company can
// show, not even for a moment.
export function useCompanySwitch() {
  return useMutation({
    mutationFn: (target: { companyId: string; slug: string; role: TWorkspaceRole }) =>
      switchCompany(target.companyId),
    meta: { showsErrorInPlace: true },
    onSuccess: (_result, target) => {
      const path = `/workspace/${target.slug}/${getStartSegment(target.role)}`;
      window.location.assign(new URL(path, window.location.origin).href);
    },
  });
}
