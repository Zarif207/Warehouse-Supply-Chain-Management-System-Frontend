import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type TReissueCodeDialogProps = {
  // The new code, or null while the dialog is closed. It is held only in the parent's state.
  code: string | null;
  onClose: () => void;
};

// A new code replaces the old one. It is shown once here and never stored.
export function ReissueCodeDialog(props: TReissueCodeDialogProps) {
  const { code, onClose } = props;

  return (
    <Dialog open={code !== null} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>New delivery code</DialogTitle>
          <DialogDescription>
            Read this code to the shop. The old code stops working now, and this one cannot be shown
            again after you close this window.
          </DialogDescription>
        </DialogHeader>
        <p className="py-4 text-center text-display-lg tracking-widest tabular-nums">{code}</p>
        <DialogFooter>
          <Button onClick={onClose}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
