"use client";

import { MessageCircle } from "lucide-react";
import { SwitchRow } from "@/components/form/SwitchRow";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useChatBubble } from "@/modules/company/chat-widget/chat-bubble-preference";

// A choice for this browser only, kept on the device and not on the company.
export function ChatBubbleSection() {
  const { isShown, setShown } = useChatBubble();

  return (
    <section id="chat" aria-labelledby="chat-heading" className="scroll-mt-20">
      <Card>
        <CardHeader>
          <CardTitle id="chat-heading">Assistant bubble</CardTitle>
          <CardDescription>
            Show or hide the chat bubble in the bottom-right corner. This only changes this browser.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SwitchRow
            icon={MessageCircle}
            label="Show the assistant bubble"
            explanation="Opens the StockFlow assistant from every page."
            isOn={isShown}
            onChange={setShown}
          />
        </CardContent>
      </Card>
    </section>
  );
}
