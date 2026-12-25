import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { PictureFrame } from "../../components/AuthFrames";

// The picture half of screen 2.1, with the form or its skeleton beside it.
export function SignUpFrame(props: { children?: ReactNode }) {
  const note = (
    <>
      <p className="text-title-md text-ink sm:text-display-sm">
        Order, receive, sell and collect. One record of every piece.
      </p>
      <p className="pt-2 text-body-sm text-muted">For wholesalers with one warehouse or many</p>
    </>
  );

  return (
    <PictureFrame note={note}>
      {props.children ?? (
        <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading">
          <Skeleton className="h-16 w-3/4" />
          <Skeleton className="h-field rounded-full" />
          <Skeleton className="h-field rounded-full" />
          <Skeleton className="h-field rounded-full" />
          <Skeleton className="h-14 rounded-full" />
        </div>
      )}
    </PictureFrame>
  );
}
