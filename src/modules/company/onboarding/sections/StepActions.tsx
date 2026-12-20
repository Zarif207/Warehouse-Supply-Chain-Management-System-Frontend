import { Button } from "@/components/ui/button";

type TStepActionsProps = {
  submitLabel?: string;
  onBack: () => void;
  onSkip: () => void;
};

export function StepActions(props: TStepActionsProps) {
  const { submitLabel = "Continue", onBack, onSkip } = props;

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
      <Button variant="secondary" onClick={onBack}>
        Back
      </Button>
      <Button variant="tertiary" className="sm:ml-auto" onClick={onSkip}>
        Skip for now
      </Button>
      <Button type="submit">{submitLabel}</Button>
    </div>
  );
}
