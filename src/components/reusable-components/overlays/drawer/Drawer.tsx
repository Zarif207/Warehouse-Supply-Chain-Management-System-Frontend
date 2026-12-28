"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, m } from "framer-motion";
import {
  Children,
  createContext,
  isValidElement,
  use,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  OverlayClose,
  OverlayHeader,
} from "@/components/reusable-components/overlays/OverlayHeader";
import {
  useMultipageModal,
  type TMultipageModalOptions,
} from "@/components/reusable-components/modal/multipage-modal/provider/useMultipageModal";
import type { TMultipageModalControls } from "@/components/reusable-components/modal/multipage-modal/types";
import {
  backdropVariants,
  drawerPageVariants,
  drawerPanelVariants,
} from "@/components/reusable-components/motion/overlayVariants";
import { OverlayPresence } from "@/components/reusable-components/motion/OverlayPresence";
import { useExitSnapshot } from "@/components/reusable-components/motion/useExitSnapshot";
import { useReturnFocus } from "@/components/reusable-components/motion/useReturnFocus";
import { DiscardQuestion } from "@/components/reusable-components/overlays/DiscardQuestion";
import { cn } from "@/lib/cn";

// The side panel twin of MultipageModal: the same `open`, `goTo`, `goBack`, `close` and payloads.
//
//   <Drawer>
//     <TriggerButton />                                  calls useDrawerSelector().open("list")
//     <Drawer.Page id="list" title="Add a product">
//       <Drawer.Body>...</Drawer.Body>
//       <Drawer.Footer>...</Drawer.Footer>
//     </Drawer.Page>
//   </Drawer>
//
// As with the modal, a component that returns Pages hides them; call it as a function.
// `className` changes the panel itself, such as a narrower one.
type TDrawerProps = TMultipageModalOptions & { children: ReactNode; className?: string };
type TDrawerPageProps = { id: string; title: string; description?: string; children: ReactNode };

const DrawerContext = createContext<TMultipageModalControls | null>(null);

export function useDrawerSelector() {
  const controls = use(DrawerContext);
  if (controls === null) throw new Error("useDrawerSelector must be used inside <Drawer>.");
  return controls;
}

function Root(props: TDrawerProps) {
  const { children, className, ...options } = props;
  const controls = useMultipageModal(options);
  const shown = useExitSnapshot(controls);
  const returnFocus = useReturnFocus();
  const { currentPageId, canGoBack, direction, goBack } = shown;
  const activePage = findPage(children, currentPageId);
  const isOpen = controls.isOpen && activePage !== undefined;

  return (
    <DrawerContext value={controls}>
      {children}
      <DialogPrimitive.Root
        open={isOpen}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) controls.requestClose();
        }}
      >
        <OverlayPresence isOpen={isOpen}>
          {activePage ? (
            <DialogPrimitive.Portal key="drawer" forceMount>
              <DialogPrimitive.Overlay forceMount asChild>
                <m.div
                  className="fixed inset-0 z-50 bg-scrim/50"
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
                onEscapeKeyDown={(event) => {
                  if (!controls.isAskingToDiscard) return;
                  event.preventDefault();
                  controls.keepEditing();
                }}
              >
                <m.div
                  className={cn(
                    "fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-canvas text-ink shadow-float outline-none",
                    className,
                  )}
                  variants={drawerPanelVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <DrawerContext value={shown}>
                    <OverlayHeader
                      key={currentPageId}
                      title={activePage.props.title}
                      description={activePage.props.description}
                      onBack={canGoBack ? goBack : undefined}
                      focusTitle={direction !== "idle"}
                    />
                    <AnimatePresence mode="wait" custom={direction}>
                      <m.div
                        key={currentPageId}
                        custom={direction}
                        variants={drawerPageVariants}
                        initial={direction === "idle" ? false : "enter"}
                        animate="center"
                        exit="exit"
                        className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto"
                      >
                        {activePage.props.children}
                      </m.div>
                    </AnimatePresence>
                    <OverlayClose />
                    {controls.isAskingToDiscard ? (
                      <DiscardQuestion onKeep={controls.keepEditing} onDiscard={controls.close} />
                    ) : null}
                  </DrawerContext>
                </m.div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          ) : null}
        </OverlayPresence>
      </DialogPrimitive.Root>
    </DrawerContext>
  );
}

// A marker: Root reads its props and draws the open one.
function Page(props: TDrawerPageProps) {
  void props;
  return null;
}

function Body(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return (
    <div className={cn("flex flex-1 flex-col gap-6 px-6 py-6 sm:px-8", className)} {...rest} />
  );
}

function Footer(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return (
    <div
      className={cn(
        "sticky bottom-0 z-10 flex flex-col-reverse gap-3 border-t border-hairline-soft bg-canvas px-6 py-5 sm:flex-row sm:px-8 sm:*:flex-1",
        className,
      )}
      {...rest}
    />
  );
}

export const Drawer = Object.assign(Root, { Page, Body, Footer });

function findPage(
  children: ReactNode,
  pageId: string | null,
): ReactElement<TDrawerPageProps> | undefined {
  for (const child of Children.toArray(children)) {
    if (!isValidElement<{ children?: ReactNode }>(child)) continue;
    if (child.type === Page) {
      const page = child as ReactElement<TDrawerPageProps>;
      if (page.props.id === pageId) return page;
      continue;
    }
    const nestedPage = findPage(child.props.children, pageId);
    if (nestedPage) return nestedPage;
  }
  return undefined;
}
