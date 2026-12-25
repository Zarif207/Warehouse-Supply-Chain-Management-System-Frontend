import { useState } from "react";

// While an overlay fades out it is already closed: no page and no payload. Keep showing the last
// open state until it is gone, so the content neither blanks nor reads a missing payload.
export function useExitSnapshot<TControls extends { isOpen: boolean }>(controls: TControls) {
  const [snapshot, setSnapshot] = useState(controls);
  if (controls.isOpen && snapshot !== controls) setSnapshot(controls);
  return controls.isOpen ? controls : snapshot;
}
