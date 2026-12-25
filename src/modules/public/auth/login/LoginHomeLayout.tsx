import { Suspense } from "react";
import { YardFrame } from "../components/AuthFrames";
import { LoginGate } from "./sections/LoginGate";
import { LoginSkeleton } from "./sections/LoginSkeleton";

// Screen 2.3.
export function LoginHomeLayout() {
  return (
    <YardFrame
      headline="Every order and every shelf, one login."
      line="Pick up where you left off, on any computer or phone."
    >
      <Suspense fallback={<LoginSkeleton />}>
        <LoginGate />
      </Suspense>
    </YardFrame>
  );
}
