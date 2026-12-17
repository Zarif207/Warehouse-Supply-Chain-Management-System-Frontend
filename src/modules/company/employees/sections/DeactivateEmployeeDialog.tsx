import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import type { TEmployee } from "../employees.types";

type TDeactivateEmployeeDialogProps = {
  employee: TEmployee | null;
  onCancel: () => void;
  onConfirm: (employee: TEmployee) => void;
};

export function DeactivateEmployeeDialog(props: TDeactivateEmployeeDialogProps) {
  const { employee, onCancel, onConfirm } = props;

  return (
    <Dialog open={employee !== null} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent>
        {employee && (
          <>
            <DialogHeader>
              <DialogTitle>Make {employee.name} inactive?</DialogTitle>
              <DialogDescription>
                They are logged out and cannot log in again. The account is not deleted, so old
                records still show who did the work.
              </DialogDescription>
            </DialogHeader>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-body-sm">
              <li>
                {employee.openTasks > 0
                  ? `${formatCount(employee.openTasks)} open tasks return to the manager.`
                  : "They have no open tasks."}
              </li>
              {employee.uncollectedCash > 0 && (
                <li className="text-error-strong">
                  They collected {formatBdt(employee.uncollectedCash)} that is not handed in yet.
                  Make sure this money reaches you.
                </li>
              )}
            </ul>
            <DialogFooter>
              <Button variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
              <Button onClick={() => onConfirm(employee)}>Make inactive</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
