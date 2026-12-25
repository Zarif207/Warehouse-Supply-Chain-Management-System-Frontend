import { Delete } from "lucide-react";
import { useEffect } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";

const MAX_DIGITS = 5;
const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"];
const keyNames: Record<string, string> = { clear: "Clear the number", back: "Delete one digit" };

type TNumberPadProps = { value: string; onChange: (value: string) => void };

// Big keys for a thumb. The number keys of a keyboard work too.
export function NumberPad(props: TNumberPadProps) {
  const { value, onChange } = props;

  const press = (key: string) => {
    if (key === "clear") return onChange("");
    if (key === "back") return onChange(value.slice(0, -1));
    // "0" stays: it says that nothing came. "05" becomes "5".
    const next = `${value}${key}`.replace(/^0+(?=\d)/, "");
    if (next.length <= MAX_DIGITS) onChange(next);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea") || event.ctrlKey || event.metaKey) return;
      if (/^\d$/.test(event.key)) press(event.key);
      else if (event.key === "Backspace") press("back");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="grid grid-cols-3 gap-2">
      {keys.map((key) => (
        <BaseButton
          key={key}
          variant="secondary"
          aria-label={keyNames[key]}
          onClick={() => press(key)}
          className="h-14 rounded-md border-hairline px-0 text-display-lg tabular-nums md:h-16"
        >
          {key === "back" ? <Delete aria-hidden="true" /> : key === "clear" ? "C" : key}
        </BaseButton>
      ))}
    </div>
  );
}
