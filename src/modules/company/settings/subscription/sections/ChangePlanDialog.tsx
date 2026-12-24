import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatMoney } from "@/lib/money";
import type { TPlan } from "../../settings.types";
import { describeLimits } from "../subscription-status";

type TChangePlanDialogProps = {
  // The plan the owner picked, or null when the dialog is closed.
  plan: TPlan | null;
  onConfirm: (plan: TPlan) => void;
  isSaving: boolean;
  onClose: () => void;
};

export function ChangePlanDialog(props: TChangePlanDialogProps) {
  const { plan, onConfirm, isSaving, onClose } = props;

  return (
    <Dialog open={plan !== null} onOpenChange={(next) => !next && onClose()}>
      {plan && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Choose {plan.name}?</DialogTitle>
            <DialogDescription>
              {formatMoney(plan.monthlyPrice)} a month for {describeLimits(plan)}. Payment runs in
              test mode, so no real money is charged.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={() => onConfirm(plan)} disabled={isSaving}>
              {isSaving ? "Saving…" : "Confirm plan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
}
