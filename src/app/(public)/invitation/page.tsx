import type { Metadata } from "next";
import { InvitationHomeLayout } from "@/modules/public/auth/invitation/InvitationHomeLayout";

// The invite token is in the URL fragment; keep the page out of search results and send no referrer.
export const metadata: Metadata = {
  title: "Accept invitation | StockFlow",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function InvitationPage() {
  return <InvitationHomeLayout />;
}
