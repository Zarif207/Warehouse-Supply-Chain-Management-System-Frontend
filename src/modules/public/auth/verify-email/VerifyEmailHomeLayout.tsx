import { Suspense } from "react";
import { CardFrame } from "../components/AuthFrames";
import { TextLink } from "../components/TextLink";
import { VerifyEmailSection, VerifySkeleton } from "./sections/VerifyEmailSection";

// Screen 2.2.
export function VerifyEmailHomeLayout() {
  const below = (
    <p>
      Confirmed already?{" "}
      <span className="text-canvas">
        <TextLink href="/login">Log in</TextLink>
      </span>
    </p>
  );

  return (
    <CardFrame below={below}>
      <Suspense fallback={<VerifySkeleton />}>
        <VerifyEmailSection />
      </Suspense>
    </CardFrame>
  );
}
