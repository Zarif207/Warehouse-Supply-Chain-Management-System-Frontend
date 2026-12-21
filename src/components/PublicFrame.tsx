import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

type TPublicFrameProps = {
  children: ReactNode;
};

// The navbar and footer shared by the public website pages.
export function PublicFrame(props: TPublicFrameProps) {
  const { children } = props;

  return (
    <div className="site flex min-h-svh flex-col overflow-x-clip">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
