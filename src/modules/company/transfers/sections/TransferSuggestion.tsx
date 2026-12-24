import { Button } from "@/components/ui/button";

type TTransferSuggestionProps = {
  title: string;
  reason: string;
  // Pieces that would be saved from expiry.
  saved: number;
  canManage: boolean;
  saving: boolean;
  onCreate: () => void;
  onDismiss: () => void;
};

export function TransferSuggestion(props: TTransferSuggestionProps) {
  const { title, reason, saved, canManage, saving, onCreate, onDismiss } = props;

  return (
    <aside
      className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6"
      aria-label="Transfer suggestion"
    >
      <span className="text-caption text-muted">Transfer suggestion</span>
      <h2 className="text-title-md">{title}</h2>
      <p className="text-body-sm text-muted">{reason}</p>
      <p className="flex items-center justify-between text-body-sm">
        <span className="text-muted">Pieces saved from expiry</span>
        <strong>about {saved}</strong>
      </p>
      {canManage ? (
        <div className="flex flex-wrap gap-3">
          <Button disabled={saving} onClick={onCreate}>
            Create draft transfer
          </Button>
          <Button variant="secondary" onClick={onDismiss}>
            Dismiss
          </Button>
        </div>
      ) : (
        <p className="text-body-sm text-muted">A manager decides whether to use this suggestion.</p>
      )}
    </aside>
  );
}
