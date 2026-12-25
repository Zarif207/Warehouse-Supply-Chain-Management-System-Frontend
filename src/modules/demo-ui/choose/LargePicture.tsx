import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ChooseButton } from "./ChooseButton";
import { DraftPicture } from "./DraftPicture";
import type { TDraftScreen } from "./screens.data";

type TLargePictureProps = {
  screen: TDraftScreen;
  option: number;
  chosen: number | null;
  onChoose: (option: number | null) => void;
};

// The drawing at full size, with the other options one click away.
export function LargePicture(props: TLargePictureProps) {
  const { screen, option, chosen, onChoose } = props;
  const [shown, setShown] = useState(option);
  const count = screen.options.length;
  const step = (by: number) => setShown(((shown - 1 + by + count) % count) + 1);
  const current = screen.options[shown - 1];

  return (
    <Dialog onOpenChange={(isOpen) => isOpen && setShown(option)}>
      <DialogTrigger
        aria-label={`Open ${screen.name}, option ${option}, large`}
        className="group relative block w-full cursor-zoom-in rounded-sm"
      >
        <DraftPicture screen={screen} option={option} />
        <span className="absolute top-3 right-3 inline-flex size-10 items-center justify-center rounded-full bg-ink text-canvas opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="size-5" aria-hidden="true" />
        </span>
      </DialogTrigger>
      <DialogContent className="max-w-7xl">
        <DialogHeader>
          <DialogTitle>
            {screen.name}: {shown}. {current?.name}
          </DialogTitle>
          <DialogDescription>{current?.about || screen.purpose}</DialogDescription>
        </DialogHeader>
        <DraftPicture screen={screen} option={shown} isLarge />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BaseButton
              variant="soft"
              size="icon"
              aria-label="Option before"
              onClick={() => step(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </BaseButton>
            <span className="text-body-md tabular-nums" aria-live="polite">
              {shown} of {count}
            </span>
            <BaseButton variant="soft" size="icon" aria-label="Next option" onClick={() => step(1)}>
              <ChevronRight aria-hidden="true" />
            </BaseButton>
          </div>
          <ChooseButton
            label={`${screen.name}, option ${shown}`}
            isChosen={chosen === shown}
            onChange={(isChosen) => onChoose(isChosen ? shown : null)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
