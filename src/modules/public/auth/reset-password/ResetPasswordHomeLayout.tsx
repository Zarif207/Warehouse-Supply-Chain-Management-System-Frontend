import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { PictureFrame } from "../components/AuthFrames";
import { ResetPasswordSection } from "./sections/ResetPasswordSection";

// Screen 2.5.
export function ResetPasswordHomeLayout() {
  const note = (
    <>
      <p className="text-title-md text-ink">Shared computer?</p>
      <p className="pt-1.5 text-body-sm text-muted">
        Do not let the browser remember your password. Turn off “Keep me logged in” too.
      </p>
    </>
  );

  return (
    <PictureFrame note={note}>
      <Suspense fallback={<Skeleton className="h-96 w-full" aria-busy="true" />}>
        <ResetPasswordSection />
      </Suspense>
    </PictureFrame>
  );
}
