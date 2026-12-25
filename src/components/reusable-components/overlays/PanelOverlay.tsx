"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { backdropVariants } from "@/components/reusable-components/motion/overlayVariants";
import { OverlayPresence } from "@/components/reusable-components/motion/OverlayPresence";
import { useReturnFocus } from "@/components/reusable-components/motion/useReturnFocus";

type TPanelOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
  // Read by screen readers.
  title: string;
  variants: Variants;
  // Position and size of the panel.
  className: string;
  children: ReactNode;
};

// A bare animated layer for menus that are not a form: the section panel on a tablet and "More" on
// a phone. A form uses Drawer or MultipageModal.
export function PanelOverlay(props: TPanelOverlayProps) {
  const { isOpen, onClose, title, variants, className, children } = props;
  const returnFocus = useReturnFocus();

  return (
    <DialogPrimitive.Root
      open={isOpen}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <OverlayPresence isOpen={isOpen}>
        <DialogPrimitive.Portal key="panel" forceMount>
          <DialogPrimitive.Overlay forceMount asChild>
            <m.div
              className="fixed inset-0 z-50 bg-scrim/40"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            />
          </DialogPrimitive.Overlay>
          <DialogPrimitive.Content
            forceMount
            asChild
            {...returnFocus}
            aria-describedby={undefined}
          >
            <m.div
              className={className}
              variants={variants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
              {children}
            </m.div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </OverlayPresence>
    </DialogPrimitive.Root>
  );
}
