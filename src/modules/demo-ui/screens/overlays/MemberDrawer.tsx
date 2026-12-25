"use client";

import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { abilities, warehouses, type TMember } from "../../demo.data";
import { Choice } from "../../kit/Choice";
import { Facts } from "../../kit/Facts";
import { TextField } from "../../kit/FormField";
import { CheckList, RowsSkeleton } from "../../kit/Rows";
import { useDemoLoading } from "../../useDemoLoading";

export function MemberButton(props: { member: TMember }) {
  const { member } = props;
  return (
    <Drawer>
      <Trigger name={member.name} />
      <Drawer.Page id="profile" title={member.name} description={member.email}>
        <Profile member={member} />
      </Drawer.Page>
      <Drawer.Page id="access" title="Change access" description={member.name}>
        <Access member={member} />
      </Drawer.Page>
    </Drawer>
  );
}

function Trigger(props: { name: string }) {
  const { open } = useDrawerSelector();
  return (
    <BaseButton
      variant="ghost"
      size="icon"
      aria-label={`Open ${props.name}`}
      onClick={() => open("profile")}
    >
      <MoreHorizontal aria-hidden="true" />
    </BaseButton>
  );
}

function Profile(props: { member: TMember }) {
  const { member } = props;
  const isLoading = useDemoLoading();
  const { close, goTo } = useDrawerSelector();

  return (
    <>
      <Drawer.Body className="gap-8">
        <CustomSuspense isLoading={isLoading} fallback={<RowsSkeleton rows={6} />}>
          <Facts
            items={[
              { term: "Role", value: member.role },
              { term: "Works in", value: member.warehouse },
              { term: "Approves purchase orders", value: member.approval },
              { term: "Last active", value: member.lastActive },
            ]}
          />
          {abilities.map((group) => (
            <section key={group.area} className="flex flex-col gap-4">
              <h3 className="text-display-sm">{group.area}</h3>
              <CheckList items={group.items} />
            </section>
          ))}
        </CustomSuspense>
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton variant="soft" onClick={close}>
          Close
        </BaseButton>
        <BaseButton disabled={isLoading} onClick={() => goTo("access")}>
          Change access
        </BaseButton>
      </Drawer.Footer>
    </>
  );
}

function Access(props: { member: TMember }) {
  const { member } = props;
  const { close } = useDrawerSelector();

  return (
    <>
      <Drawer.Body>
        <div className="flex flex-col gap-3" role="group" aria-label="Warehouses">
          {warehouses.map((warehouse) => (
            <Choice
              key={warehouse.name}
              isBoxed
              type="checkbox"
              defaultChecked={warehouse.name.startsWith(member.warehouse)}
              label={warehouse.name}
              detail={warehouse.detail}
            />
          ))}
        </div>
        <TextField
          label="Approves purchase orders up to (BDT)"
          help="Bigger orders come to you."
          inputMode="numeric"
          defaultValue="3,000"
        />
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton variant="soft" onClick={close}>
          Cancel
        </BaseButton>
        <BaseButton
          onClick={() => {
            close();
            toast.success("Access saved");
          }}
        >
          Save changes
        </BaseButton>
      </Drawer.Footer>
    </>
  );
}
