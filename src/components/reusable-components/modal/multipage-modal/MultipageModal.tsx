"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, m } from "framer-motion";
import {
  Children,
  isValidElement,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  OverlayClose,
  OverlayHeader,
} from "@/components/reusable-components/overlays/OverlayHeader";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import {
  backdropVariants,
  modalPageVariants,
} from "@/components/reusable-components/motion/overlayVariants";
import { OverlayPresence } from "@/components/reusable-components/motion/OverlayPresence";
import { useExitSnapshot } from "@/components/reusable-components/motion/useExitSnapshot";
import { useReturnFocus } from "@/components/reusable-components/motion/useReturnFocus";
import { DiscardQuestion } from "@/components/reusable-components/overlays/DiscardQuestion";
import { cn } from "@/lib/cn";
import { MultipageModalContext } from "./provider/MultipageModalContext";
import { useMultipageModal, type TMultipageModalOptions } from "./provider/useMultipageModal";
import type { TMultipageModalPageProps } from "./types";

// A small router inside a dialog: every step is a <MultipageModal.Page>, and any child moves
// between steps with `useMultipageModalSelector()`.
//
//   <MultipageModal>
//     <AddProductButton />                                    calls open("details")
//     <MultipageModal.Page id="details" title="New product">
//       <DetailsStep />                                       calls goTo("price", { name })
//     </MultipageModal.Page>
//     <MultipageModal.Page id="price" title="Price"><PriceStep /></MultipageModal.Page>
//     {successErrorModalPages()}
//   </MultipageModal>
//
// - A Page must be visible in the children. A component that returns Pages hides them, so call it
//   as a function: {productPages()}.
// - Only the open page is mounted. Keep a draft that spans steps in a provider around the modal.
// - Mount the modal above any list its action refreshes, or the refresh removes the open modal.
// - Load a heavy page body with next/dynamic and preload it from the trigger on hover and focus.
type TMultipageModalProps = TMultipageModalOptions & {
  children: ReactNode;
  // A click outside: "at-root" closes only on the first page, so a stray click cannot lose steps.
  overlayDismiss?: "at-root" | "always" | "never";
  // For work done on a phone in the warehouse or on the road.
  fullScreenOnPhone?: boolean;
};

function Root(props: TMultipageModalProps) {
  const { children, overlayDismiss = "at-root", fullScreenOnPhone, ...options } = props;
  const controls = useMultipageModal(options);
  const shown = useExitSnapshot(controls);
  const returnFocus = useReturnFocus();
  const { currentPageId, canGoBack, direction, goBack } = shown;
  const { close, requestClose, keepEditing, isAskingToDiscard } = controls;
  const activePage = findPage(children, currentPageId);
  const isOpen = controls.isOpen && activePage !== undefined;
  const canStepBack = canGoBack && activePage?.props.isFinal !== true;
  const closesOnOverlay =
    overlayDismiss === "always" || (overlayDismiss === "at-root" && !canStepBack);

  return (
    <MultipageModalContext value={controls}>
      {children}
      <DialogPrimitive.Root
        open={isOpen}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) requestClose();
        }}
      >
        <OverlayPresence isOpen={isOpen}>
          {activePage ? (
            <DialogPrimitive.Portal key="modal" forceMount>
              <DialogPrimitive.Overlay forceMount asChild>
                <m.div
                  className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-scrim/50"
                  variants={backdropVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <div
                    className={cn(
                      "grid min-h-full place-items-center p-4",
                      fullScreenOnPhone && "max-sm:p-0",
                    )}
                  >
                    <DialogPrimitive.Content
                      forceMount
                      asChild
                      {...returnFocus}
                      {...(activePage.props.description ? {} : { "aria-describedby": undefined })}
                      onEscapeKeyDown={(event) => {
                        event.preventDefault();
                        if (isAskingToDiscard) keepEditing();
                        else if (canStepBack) goBack();
                        else requestClose();
                      }}
                      onInteractOutside={(event) => {
                        if (!closesOnOverlay) event.preventDefault();
                      }}
                    >
                      <m.div
                        className={cn(
                          "relative flex w-full flex-col outline-none",
                          pageSizes[activePage.props.size ?? "md"],
                          fullScreenOnPhone && "max-sm:min-h-dvh max-sm:max-w-none",
                        )}
                        variants={backdropVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        <MultipageModalContext value={shown}>
                          <AnimatePresence mode="wait" custom={direction}>
                            <m.div
                              key={currentPageId}
                              custom={direction}
                              variants={modalPageVariants}
                              initial="enter"
                              animate="center"
                              exit="exit"
                              className={cn(
                                "relative flex min-h-0 flex-col overflow-hidden rounded-lg bg-canvas text-ink shadow-float",
                                fullScreenOnPhone && "max-sm:flex-1 max-sm:rounded-none",
                              )}
                            >
                              <OverlayHeader
                                title={activePage.props.title}
                                description={activePage.props.description}
                                isHidden={activePage.props.hideHeader}
                                onBack={
                                  canStepBack && !activePage.props.hidesBack ? goBack : undefined
                                }
                                focusTitle={direction !== "idle"}
                              />
                              <SmoothResizeWrapper>{activePage.props.children}</SmoothResizeWrapper>
                              {activePage.props.hideHeader ? null : <OverlayClose />}
                              {isAskingToDiscard ? (
                                <DiscardQuestion onKeep={keepEditing} onDiscard={close} />
                              ) : null}
                            </m.div>
                          </AnimatePresence>
                        </MultipageModalContext>
                      </m.div>
                    </DialogPrimitive.Content>
                  </div>
                </m.div>
              </DialogPrimitive.Overlay>
            </DialogPrimitive.Portal>
          ) : null}
        </OverlayPresence>
      </DialogPrimitive.Root>
    </MultipageModalContext>
  );
}

// A marker: Root reads its props and draws the open one.
function Page(props: TMultipageModalPageProps) {
  void props;
  return null;
}

function Body(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return <div className={cn("flex flex-col gap-6 px-6 py-6 sm:px-8", className)} {...rest} />;
}

// The actions follow the form, aligned to the right on wide screens.
function Footer(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-3 border-t border-hairline-soft bg-canvas px-6 py-5 sm:flex-row sm:justify-end sm:px-8",
        className,
      )}
      {...rest}
    />
  );
}

export const MultipageModal = Object.assign(Root, { Page, Body, Footer });

const pageSizes = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-3xl",
  xl: "max-w-5xl",
} satisfies Record<NonNullable<TMultipageModalPageProps["size"]>, string>;

// Looks through fragments and providers too, but never inside a Page.
function findPage(
  children: ReactNode,
  pageId: string | null,
): ReactElement<TMultipageModalPageProps> | undefined {
  for (const child of Children.toArray(children)) {
    if (!isValidElement<{ children?: ReactNode }>(child)) continue;
    if (child.type === Page) {
      const page = child as ReactElement<TMultipageModalPageProps>;
      if (page.props.id === pageId) return page;
      continue;
    }
    const nestedPage = findPage(child.props.children, pageId);
    if (nestedPage) return nestedPage;
  }
  return undefined;
}
