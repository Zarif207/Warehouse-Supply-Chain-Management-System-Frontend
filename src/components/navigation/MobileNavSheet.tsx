"use client";

import { Menu } from "lucide-react";
import { type MouseEvent, type ReactNode, useState } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type TMobileNavSheetProps = {
  title: string;
  children: ReactNode;
};

export function MobileNavSheet(props: TMobileNavSheetProps) {
  const { title, children } = props;
  const [open, setOpen] = useState(false);

  // Close the sheet after the user follows any link inside it.
  const closeOnLinkClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpen(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="icon" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <div className="flex h-16 shrink-0 items-center px-6">
          <Logo />
        </div>
        <SheetTitle className="sr-only">{title}</SheetTitle>
        <SheetDescription>Navigate between pages</SheetDescription>
        <div className="px-3 pb-6" onClick={closeOnLinkClick}>
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}
