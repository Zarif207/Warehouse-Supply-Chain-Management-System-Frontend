import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";
import type { TChoice } from "./choice.types";
import { ChooseButton } from "./ChooseButton";
import { LargePicture } from "./LargePicture";
import type { TDraftScreen } from "./screens.data";

type TScreenChoiceProps = {
  screen: TDraftScreen;
  choice: TChoice;
  onSave: (id: string, change: Partial<TChoice>) => void;
};

// One screen: its options side by side, one of them to choose, and room for a remark.
export function ScreenChoice(props: TScreenChoiceProps) {
  const { screen, choice, onSave } = props;
  const choose = (option: number | null) => onSave(screen.id, { option });

  return (
    <li id={`choose-${screen.id}`} className="flex scroll-mt-44 flex-col gap-5 py-8">
      <div className="flex flex-col gap-1">
        <h4 className="text-display-md">
          {screen.name} <span className="text-body-md text-muted">{screen.id}</span>
        </h4>
        <p className="max-w-3xl text-body-md text-muted">{screen.purpose}</p>
      </div>
      <ul className="grid gap-x-6 gap-y-8 md:grid-cols-2">
        {screen.options.map((option, index) => {
          const number = index + 1;
          const isChosen = choice.option === number;
          return (
            <li key={option.name} className="flex flex-col gap-3">
              <div
                className={cn(
                  "rounded-sm",
                  isChosen && "ring-3 ring-primary ring-offset-4 ring-offset-canvas",
                )}
              >
                <LargePicture
                  screen={screen}
                  option={number}
                  chosen={choice.option}
                  onChoose={choose}
                />
              </div>
              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-title-md">
                    {number}. {option.name}
                  </span>
                  <span className="text-body-sm text-muted">{option.about}</span>
                </div>
                <ChooseButton
                  label={`${screen.name}, option ${number}`}
                  isChosen={isChosen}
                  onChange={(isNowChosen) => choose(isNowChosen ? number : null)}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <Input
        key={choice.note}
        aria-label={`Change something in ${screen.name}`}
        placeholder="Change something? For example: option 2, with the history of 4"
        defaultValue={choice.note}
        maxLength={1000}
        onBlur={(event) => {
          const note = event.target.value.trim();
          if (note !== choice.note) onSave(screen.id, { note });
        }}
      />
    </li>
  );
}
