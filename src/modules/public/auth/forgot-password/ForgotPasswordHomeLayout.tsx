import { YardFrame } from "../components/AuthFrames";
import { ForgotPasswordSection } from "./sections/ForgotPasswordSection";

// Screen 2.4.
export function ForgotPasswordHomeLayout() {
  return (
    <YardFrame
      headline="Back to work in a minute."
      line="Your tasks, orders and stock stay exactly as you left them."
    >
      <ForgotPasswordSection />
    </YardFrame>
  );
}
