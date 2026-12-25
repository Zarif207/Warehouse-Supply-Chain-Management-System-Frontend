import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";

// Asked once before typed values are lost. It sits inside the dialog, so the focus stays trapped.
export function DiscardQuestion(props: { onKeep: () => void; onDiscard: () => void }) {
  const { onKeep, onDiscard } = props;

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-scrim/40 p-4">
      <div
        role="alertdialog"
        aria-labelledby="discard-title"
        aria-describedby="discard-text"
        className="flex w-full max-w-sm flex-col gap-5 rounded-lg bg-canvas p-6 text-ink shadow-float"
      >
        <div className="flex flex-col gap-1">
          <p id="discard-title" className="text-display-sm">
            Leave without saving?
          </p>
          <p id="discard-text" className="text-body-sm text-muted">
            What you typed will be lost.
          </p>
        </div>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:*:flex-1">
          <BaseButton variant="secondary" autoFocus onClick={onKeep}>
            Keep editing
          </BaseButton>
          <BaseButton variant="danger" onClick={onDiscard}>
            Discard
          </BaseButton>
        </div>
      </div>
    </div>
  );
}
