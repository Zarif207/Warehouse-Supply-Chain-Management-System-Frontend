import { CameraOff, ScanBarcode } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { ScannerArt } from "./ScannerArt";

// `BarcodeDetector` is not in the TypeScript DOM types yet.
type TBarcodeDetector = {
  detect: (source: HTMLVideoElement) => Promise<{ rawValue: string }[]>;
};

const DETECT_EVERY_MS = 300;

const corners = [
  "top-5 left-5 border-t border-l",
  "top-5 right-5 border-t border-r",
  "bottom-5 left-5 border-b border-l",
  "right-5 bottom-5 border-r border-b",
];

// The camera of "Scan a product": it starts with the panel and stops after one code.
export function CameraView(props: {
  onCode: (code: string) => void;
  startOn?: boolean;
  fullWidth?: boolean;
}) {
  const { onCode, startOn = true, fullWidth = false } = props;
  const [isOn, setOn] = useState(startOn);
  const [message, setMessage] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  // The camera must not restart when the caller's function changes.
  const latest = useRef(onCode);
  useEffect(() => {
    latest.current = onCode;
  });
  const isSupported = useSyncExternalStore(
    () => () => {},
    () => "BarcodeDetector" in window,
    () => false,
  );
  const isRunning = isOn && isSupported;

  useEffect(() => {
    if (!isRunning) return;
    const Detector = (window as unknown as { BarcodeDetector: new () => TBarcodeDetector })
      .BarcodeDetector;
    const detector = new Detector();
    let stream: MediaStream | null = null;
    let timer: number | undefined;
    let cancelled = false;

    // Without a secure connection there is no `mediaDevices` at all.
    Promise.resolve()
      .then(() => navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }))
      .then((media) => {
        const video = videoRef.current;
        if (cancelled || !video) {
          media.getTracks().forEach((track) => track.stop());
          return;
        }
        stream = media;
        video.srcObject = media;
        void video.play();
        timer = window.setInterval(async () => {
          const found = await detector.detect(video).catch(() => []);
          if (cancelled || !found[0]?.rawValue) return;
          cancelled = true;
          window.clearInterval(timer);
          setOn(false);
          latest.current(found[0].rawValue);
        }, DETECT_EVERY_MS);
      })
      .catch(() => {
        setMessage("The camera did not start. Type the code instead.");
        setOn(false);
      });

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [isRunning]);

  return (
    <div className="flex flex-col items-start gap-3">
      <div
        className={cn(
          "relative flex h-80 w-full items-center justify-center overflow-hidden rounded-md bg-primary-soft",
          fullWidth && "sm:h-92",
        )}
      >
        {isRunning ? (
          <video
            ref={videoRef}
            muted
            playsInline
            aria-label="Camera view"
            className="absolute inset-0 size-full object-cover"
          />
        ) : fullWidth && message ? (
          <div className="flex flex-col items-center gap-3 p-6 text-center">
            <CameraOff className="size-20 text-muted" />
            <p className="text-title-md">The camera did not start</p>
            <p className="text-body-sm text-muted">Type the code instead.</p>
          </div>
        ) : (
          <div className="rounded-md bg-canvas px-6 pt-5 pb-3">
            <ScannerArt className="w-64 max-w-full" />
          </div>
        )}
        {corners.map((corner) => (
          <span
            key={corner}
            aria-hidden="true"
            className={cn("absolute size-9 border-primary", corner)}
          />
        ))}
      </div>
      {isSupported ? (
        <BaseButton
          variant="secondary"
          className={cn(fullWidth && "w-full")}
          onClick={() => {
            setMessage("");
            setOn((current) => !current);
          }}
        >
          {fullWidth ? <ScanBarcode /> : null}
          {isOn ? "Stop the camera" : "Scan with the camera"}
        </BaseButton>
      ) : (
        <p className="text-body-sm text-muted">
          This browser cannot read barcodes with the camera. Type the code instead.
        </p>
      )}
      {message && !fullWidth ? (
        <p role="alert" className="text-body-sm text-error-strong">
          {message}
        </p>
      ) : null}
    </div>
  );
}
