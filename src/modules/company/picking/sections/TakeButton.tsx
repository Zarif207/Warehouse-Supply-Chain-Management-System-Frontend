import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";

type TTakeButtonProps = {
  quantity: number;
  isTaking: boolean;
  isPaused: boolean;
  onTake: () => void;
};

export function TakeButton(props: TTakeButtonProps) {
  const { quantity, isTaking, isPaused, onTake } = props;
  return (
    <BaseButton
      size="lg"
      className="w-full"
      isLoading={isTaking}
      disabled={isPaused}
      onClick={onTake}
    >
      I have {quantity}
    </BaseButton>
  );
}
