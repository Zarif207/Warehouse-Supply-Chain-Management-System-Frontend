"use client";

import { Select } from "@/components/ui/select";
import { usePortalCompany } from "../portal-company";

// A supplier linked to one company sees its name; with several, a picker chooses the company the
// portal shows.
export function PortalCompanyPicker() {
  const { companies, company, setCompanyId, userName } = usePortalCompany();

  return (
    <div className="ml-auto flex items-center gap-3">
      {companies.length > 1 ? (
        <Select
          aria-label="Company"
          className="h-10 w-52"
          value={company.id}
          onChange={(event) => setCompanyId(event.target.value)}
        >
          {companies.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </Select>
      ) : (
        <span className="hidden truncate text-body-sm text-muted sm:block">{company.name}</span>
      )}
      <span className="hidden truncate text-body-sm sm:block">{userName}</span>
    </div>
  );
}
