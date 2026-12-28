import { X } from "lucide-react";
import { ChatAvatar } from "../components/ChatAssistantMark";

type TChatHeaderProps = {
  onNewChat: () => void;
  onClose: () => void;
};

// Title and "New chat". New chat clears at once, with no confirmation: the viewer just chose it.
// The close control stays on the phone sheet too, where the launcher is hidden.
export function ChatHeader(props: TChatHeaderProps) {
  const { onNewChat, onClose } = props;

  return (
    <>
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-hairline-soft px-6 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <ChatAvatar />
          <h2 className="truncate text-title-md">Ask StockFlow</h2>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onNewChat}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-canvas px-3.5 text-caption font-semibold text-ink transition-[color,background-color,border-color,scale] duration-150 ease-out hover:border-border-strong hover:bg-surface-soft focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            New chat
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close StockFlow assistant"
            title="Close StockFlow assistant"
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-[color,background-color,scale] duration-150 ease-out hover:bg-surface-soft hover:text-ink focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            <X strokeWidth={1.75} className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
