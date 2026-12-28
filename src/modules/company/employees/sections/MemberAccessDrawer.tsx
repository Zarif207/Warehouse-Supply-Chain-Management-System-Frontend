import { Avatar } from "@/components/Avatar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { memberRoleLabels, worksIn, approvalLabel, abilities } from "../member-labels";
import type { TMember } from "../employees.types";

export function MemberAccessDrawer({ member, onClose }: { member: TMember; onClose: () => void }) {
  return (
    <Drawer open onOpenChange={(open) => !open && onClose()} initialPageId="access">
      <Drawer.Page id="access" title="Member access">
        <Drawer.Body>
          <div className="flex items-center gap-3 rounded-md bg-primary-soft p-4">
            <Avatar name={member.name} className="size-12" />
            <div>
              <p className="text-title-md">{member.name}</p>
              <p className="text-body-sm text-muted">{member.email}</p>
            </div>
          </div>
          <dl className="space-y-3">
            {[
              ["Role", memberRoleLabels[member.role]],
              ["Works in", worksIn(member)],
              ["Approves purchase orders", approvalLabel(member)],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1 rounded-md bg-surface-soft p-3">
                <dt className="text-body-sm text-muted">{label}</dt>
                <dd className="text-title-sm">{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="text-title-sm">Current permissions</h3>
          <ul className="space-y-2">
            {abilities(member).map((ability) => (
              <li key={ability} className="text-body-sm">
                {ability}
              </li>
            ))}
          </ul>
          <p className="rounded-md bg-warning-soft p-3 text-body-sm">
            Access changes are unavailable. Existing permissions are shown here.
          </p>
        </Drawer.Body>
        <Drawer.Footer>
          <BaseButton variant="secondary" onClick={onClose}>
            Close
          </BaseButton>
        </Drawer.Footer>
      </Drawer.Page>
    </Drawer>
  );
}
