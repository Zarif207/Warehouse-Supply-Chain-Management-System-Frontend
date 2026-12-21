import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import type { TCollectionGroup } from "../payments.types";
import { useHandInPayment } from "../services/payments.service.hooks";

type TCollectorsPanelProps = {
  groups: TCollectionGroup[];
  // Only a manager or the owner confirms that money was handed in.
  canConfirm: boolean;
};

export function CollectorsPanel(props: TCollectorsPanelProps) {
  const { groups, canConfirm } = props;
  const handIn = useHandInPayment();

  // One tap confirms every payment of the collector, one request each.
  const handleConfirm = async (group: TCollectionGroup) => {
    try {
      await Promise.all(group.payments.map((payment) => handIn.mutateAsync(payment.id)));
      toast.success("Marked as handed in", {
        description: `${group.collector.name} · ${formatMoney(group.amount)}`,
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not confirm the money.");
    }
  };

  return (
    <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
      <h2 className="text-title-md">Money with collectors</h2>
      <p className="text-body-sm text-muted">
        Collected by staff or an SR, but not handed in to a manager yet.
      </p>
      {groups.length === 0 ? (
        <p className="text-body-sm text-muted">Everything collected has been handed in.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {groups.map((group) => (
            <li key={group.collector.id} className="flex items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="text-title-sm">{group.collector.name}</span>
                <span className="text-body-sm text-muted">
                  {group.payments.length} {group.payments.length === 1 ? "payment" : "payments"} ·{" "}
                  {group.payments.map((payment) => payment.shop.name).join(", ")}
                </span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-title-sm tabular-nums">{formatMoney(group.amount)}</span>
                {canConfirm && (
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={handIn.isPending}
                    onClick={() => handleConfirm(group)}
                  >
                    Confirm handed in
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
