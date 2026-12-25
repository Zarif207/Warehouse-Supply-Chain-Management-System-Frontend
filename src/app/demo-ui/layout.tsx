import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/modules/demo-ui/lab/lab-theme.css";

export const metadata: Metadata = { title: "UI lab", robots: { index: false } };

// Design review only: sample data, no API calls, and not served in production.
export default function DemoUiLayout({ children }: LayoutProps<"/demo-ui">) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
