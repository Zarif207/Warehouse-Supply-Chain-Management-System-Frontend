import { Building2 } from "lucide-react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { companies } from "../../demo.data";
import { ScreenHeader } from "../../app/ScreenHeader";
import { Panel } from "../../kit/Panel";
import { Initials } from "../../kit/Rows";
import { Status } from "../../kit/Status";
import { NewCompanyButton } from "../overlays/NewCompanyModal";
import { OpenCompanyButton } from "../overlays/OpenCompanyModal";

export function WorkspaceSection() {
  return (
    <>
      <ScreenHeader
        icon={Building2}
        tone="pink"
        title="Where are you working today?"
        below="3 companies"
        actions={<NewCompanyButton />}
      />
      <Panel>
        <ul className="flex flex-col divide-y divide-hairline-soft">
          {companies.map((company) => (
            <li key={company.name} className="flex min-h-20 flex-wrap items-center gap-4 py-3">
              <Initials name={company.name} />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-title-md">{company.name}</span>
                <span className="text-body-sm text-muted">{company.detail}</span>
              </div>
              <ShowIf condition={company.lastUsed}>
                <span className="hidden text-body-sm text-muted sm:inline">Last used</span>
              </ShowIf>
              {company.paused ? (
                <Status tone="stopped">Paused</Status>
              ) : (
                <OpenCompanyButton company={company.name} isPrimary={company.lastUsed} />
              )}
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
