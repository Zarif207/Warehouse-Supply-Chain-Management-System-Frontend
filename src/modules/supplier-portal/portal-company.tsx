"use client";

import { createContext, type ReactNode, use, useState } from "react";
import { createApiKeys } from "@/configs/api_keys";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";

type TPortalCompany = { id: string; name: string };

type TPortalCompanyValue = {
  companies: TPortalCompany[];
  company: TPortalCompany;
  setCompanyId: (id: string) => void;
  userName: string;
  // Query keys of the portal reads. The company comes first, so one company's list is never shown
  // under another.
  keys: ReturnType<typeof createApiKeys>;
};

const PortalCompanyContext = createContext<TPortalCompanyValue | null>(null);

type TPortalCompanyProviderProps = {
  children: ReactNode;
};

// A supplier linked to several companies works in one at a time. The session guard has already
// checked that the supplier has at least one company before this mounts.
export function PortalCompanyProvider(props: TPortalCompanyProviderProps) {
  const { children } = props;
  const me = useMe();
  const [chosenId, setChosenId] = useState<string | null>(null);

  if (!me.data) return null;
  const companies = me.data.supplierCompanies.map((item) => ({ id: item.id, name: item.name }));
  const company = companies.find((item) => item.id === chosenId) ?? companies[0];
  if (!company) return null;

  return (
    <PortalCompanyContext
      value={{
        companies,
        company,
        setCompanyId: setChosenId,
        userName: me.data.user.name,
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
