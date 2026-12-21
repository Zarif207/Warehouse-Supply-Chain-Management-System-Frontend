import type { Metadata } from "next";
import { ContactHomeLayout } from "@/modules/public/contact/ContactHomeLayout";

export const metadata: Metadata = {
  title: "Book a demo | StockFlow",
  description: "A twenty-minute walkthrough of StockFlow with your own products.",
};

export default function ContactPage() {
  return <ContactHomeLayout />;
}
