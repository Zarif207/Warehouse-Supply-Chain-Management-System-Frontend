"use client";

import { useCallback, useRef, useState } from "react";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { useChatBubble } from "./chat-bubble-preference";
import { ChatComposer } from "./sections/ChatComposer";
import { ChatConversation } from "./sections/ChatConversation";
import { ChatHeader } from "./sections/ChatHeader";
import { ChatLauncher } from "./sections/ChatLauncher";
import { ChatPanel } from "./sections/ChatPanel";
import { useChatWidget } from "./services/chat-widget.service.hooks";

// The one mount point: a launcher and panel floating bottom-right on every company page. The key
// gives each company its own conversation.
export function ChatWidget() {
  const { activeCompany } = useWorkspaceSession();
  return <ChatWidgetBody key={activeCompany.id} />;
}

function ChatWidgetBody() {
  const { isShown } = useChatBubble();
  const chat = useChatWidget();
  const [isOpen, setIsOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const toggle = useCallback(() => setIsOpen((wasOpen) => !wasOpen), []);
  const close = useCallback(() => setIsOpen(false), []);

  // Turned off in Settings: nothing renders, and the open panel goes with the bubble because the
  // bubble is the only way to close it.
  if (!isShown) return null;

  return (
    <>
      <ChatPanel isOpen={isOpen} onClose={close} launcherRef={launcherRef}>
        <ChatHeader onNewChat={chat.startNewConversation} onClose={close} />
        <ChatConversation
          messages={chat.messages}
          isSending={chat.isSending}
          isLimitReached={chat.isLimitReached}
          onSend={chat.send}
          scrollNonce={chat.scrollNonce}
          scrollBehavior={chat.scrollBehavior}
          showScrollToBottom={chat.showScrollToBottom}
          onShowScrollToBottomChange={chat.setShowScrollToBottom}
          onRequestScroll={chat.requestScroll}
        />
        <ChatComposer
          onSend={chat.send}
          isSending={chat.isSending}
          isLimitReached={chat.isLimitReached}
          isNearLimit={chat.isNearLimit}
          remainingMessages={chat.remainingMessages}
          onNewChat={chat.startNewConversation}
        />
      </ChatPanel>
      <ChatLauncher isOpen={isOpen} onToggle={toggle} buttonRef={launcherRef} />
    </>
  );
}
