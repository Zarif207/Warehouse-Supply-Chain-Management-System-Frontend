import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatBdt } from "@/lib/formatNumber";
import type { TPublicPlan } from "@/modules/shared/plans/plans.types";
import { describeLimits } from "../subscription-status";

type TChangePlanDialogProps = {
  // The plan the owner picked, or null when the dialog is closed.
  plan: TPublicPlan | null;
  onConfirm: (plan: TPublicPlan) => void;
  onClose: () => void;
};

export function ChangePlanDialog(props: TChangePlanDialogProps) {
  const { plan, onConfirm, onClose } = props;

  return (
    <Dialog open={plan !== null} onOpenChange={(next) => !next && onClose()}>
      {plan && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Choose {plan.name}?</DialogTitle>
            <DialogDescription>
              {formatBdt(plan.price)} a month for {describeLimits(plan)}. Payment runs in test mode,
              so no real money is charged.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={() => onConfirm(plan)}>Confirm plan</Button>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
}
