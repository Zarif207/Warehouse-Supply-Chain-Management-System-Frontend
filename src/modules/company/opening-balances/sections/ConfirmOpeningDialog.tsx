import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type TConfirmOpeningDialogProps = {
  open: boolean;
  count: number;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmOpeningDialog(props: TConfirmOpeningDialogProps) {
  const { open, count, onConfirm, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Save {count} {count === 1 ? "entry" : "entries"} as Opening?
          </DialogTitle>
          <DialogDescription>
            Check the three lists first. Saved entries cannot be changed or removed here. Later,
            stock changes only through receiving, sales, returns, transfers and stock counts.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="secondary" onClick={onClose}>
            Check again
          </Button>
          <Button onClick={onConfirm}>Save as Opening</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
