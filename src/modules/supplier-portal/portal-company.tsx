"use client";

import { createContext, type ReactNode, use, useEffect } from "react";
import { ErrorState } from "@/components/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { createApiKeys } from "@/configs/api_keys";
import { useMe, useSwitchCompany } from "@/modules/shared/session/services/session.service.hooks";
import type { TMe } from "@/types/session/me.types";

type TPortalCompany = { id: string; name: string };

type TPortalCompanyValue = {
  me: TMe;
  companies: TPortalCompany[];
  company: TPortalCompany;
  chooseCompany: (id: string) => void;
  isSwitching: boolean;
  // Query keys of the portal reads. The company comes first, so one company's list is never shown
  // under another.
  keys: ReturnType<typeof createApiKeys>;
};

const PortalCompanyContext = createContext<TPortalCompanyValue | null>(null);

type TPortalCompanyProviderProps = {
  children: ReactNode;
};

// A supplier linked to several companies works in one at a time: the active company of the
// session. The session guard has already checked that there is at least one.
export function PortalCompanyProvider(props: TPortalCompanyProviderProps) {
  const { children } = props;
  const me = useMe();
  const switcher = useSwitchCompany();
  const companies: TPortalCompany[] = me.data?.supplierCompanies ?? [];
  const active = companies.find((item) => item.id === me.data?.activeCompanyId);
  const company = active ?? companies[0];
  // With several companies and none chosen the backend refuses the portal calls.
  const mustChoose = !active && companies.length > 1;
  const firstId = companies[0]?.id;
  const { mutate, isIdle } = switcher;

  useEffect(() => {
    if (mustChoose && isIdle && firstId) mutate(firstId);
  }, [mustChoose, isIdle, firstId, mutate]);

  if (switcher.isError && mustChoose) {
    return <ErrorState error={switcher.error} onRetry={() => switcher.reset()} />;
  }
  if (!me.data || !company || mustChoose) {
    return <Skeleton className="m-8 h-64" aria-busy="true" />;
  }

  return (
    <PortalCompanyContext
      value={{
        me: me.data,
        companies,
        company,
        chooseCompany: (id) => mutate(id),
        isSwitching: switcher.isPending,
        keys: createApiKeys({ companyId: company.id, role: "supplier" }),
      }}
    >
      {children}
    </PortalCompanyContext>
  );
}

export function usePortalCompany() {
  const value = use(PortalCompanyContext);
  if (!value) throw new Error("usePortalCompany must be used inside PortalCompanyProvider");
  return value;
}
