import { Check } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";

type TChooseButtonProps = {
  label: string;
  isChosen: boolean;
  onChange: (isChosen: boolean) => void;
};

export function ChooseButton(props: TChooseButtonProps) {
  const { label, isChosen, onChange } = props;
  return (
    <BaseButton
      variant={isChosen ? "primary" : "soft"}
      aria-pressed={isChosen}
      onClick={() => onChange(!isChosen)}
    >
      <ShowIf condition={isChosen}>
        <Check aria-hidden="true" />
      </ShowIf>
      {isChosen ? "Chosen" : "Choose"}
      <span className="sr-only"> {label}</span>
    </BaseButton>
  );
}
