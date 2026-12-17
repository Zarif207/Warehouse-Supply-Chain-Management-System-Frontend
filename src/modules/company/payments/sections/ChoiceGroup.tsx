import { Button } from "@/components/ui/button";

type TChoiceGroupProps<TValue extends string> = {
  label: string;
  value: TValue;
  options: { value: TValue; label: string }[];
  onChange: (value: TValue) => void;
};

export function ChoiceGroup<TValue extends string>(props: TChoiceGroupProps<TValue>) {
  const { label, value, options, onChange } = props;

  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option.value}
          role="radio"
          aria-checked={option.value === value}
          variant={option.value === value ? "primary" : "secondary"}
          size="sm"
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
