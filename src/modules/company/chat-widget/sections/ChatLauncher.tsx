import { X } from "lucide-react";
import type { RefObject } from "react";
import { cn } from "@/lib/cn";
import { ChatAssistantIcon } from "../components/ChatAssistantMark";

type TChatLauncherProps = {
  isOpen: boolean;
  onToggle: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
};

// Fixed bottom-right, always fully opaque and not draggable. It sits above the phone bottom bar
// (4rem plus the safe area) and in the corner on a computer. z-40 matches the bottom bar; page
// dialogs sit above it.
export function ChatLauncher(props: TChatLauncherProps) {
  const { isOpen, onToggle, buttonRef } = props;
  const label = isOpen ? "Close StockFlow assistant" : "Open StockFlow assistant";

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      aria-expanded={isOpen}
      aria-haspopup="dialog"
      className={cn(
        "fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-primary text-on-primary shadow-float lg:right-6 lg:bottom-6 print:hidden",
        "transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none",
        // The bubble mounts at hydration, so it arrives instead of popping in.
        "starting:scale-75 starting:opacity-0",
        "hover:opacity-90 active:scale-95 motion-reduce:active:scale-100",
        "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none",
        // Below sm the panel is a sheet that covers the corner; its own close button is the way out.
        isOpen && "max-sm:hidden",
      )}
    >
      {isOpen ? (
        <X className="size-6" aria-hidden="true" />
      ) : (
        <ChatAssistantIcon className="size-7" />
      )}
    </button>
  );
}
