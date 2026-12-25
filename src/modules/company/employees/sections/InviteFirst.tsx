import { EmptyState } from "@/components/EmptyState";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";

// Only the owner is in the team so far.
export function InviteFirst(props: { onInvite: () => void }) {
  const { onInvite } = props;

  return (
    <div className="flex flex-col items-center gap-2 px-4 pb-8">
      <EmptyState
        title="Invite your first person"
        description="A manager runs a warehouse: orders, stock and confirmation. Warehouse staff receive, pick, pack, deliver and enter orders."
        action={<BaseButton onClick={onInvite}>Invite someone</BaseButton>}
      />
    </div>
  );
}
