"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

// `BarcodeDetector` is not in the TypeScript DOM types yet.
type TBarcodeDetector = {
  detect: (source: HTMLVideoElement) => Promise<{ rawValue: string }[]>;
};
type TBarcodeDetectorConstructor = new (options?: { formats?: string[] }) => TBarcodeDetector;

type TCameraScannerProps = {
  onCode: (code: string) => void;
};

const DETECT_EVERY_MS = 300;

export function CameraScanner(props: TCameraScannerProps) {
  const { onCode } = props;
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Typing the code always works; the camera is only offered where the browser can read barcodes.
  const supported = useSyncExternalStore(
    () => () => {},
    () => "BarcodeDetector" in window,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const Detector = (window as unknown as { BarcodeDetector: TBarcodeDetectorConstructor })
      .BarcodeDetector;
    const detector = new Detector();
    let stream: MediaStream | null = null;
    let timer: number | undefined;
    let cancelled = false;

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "environment" } })
      .then((media) => {
        if (cancelled) {
          media.getTracks().forEach((track) => track.stop());
          return;
        }
        stream = media;
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = media;
        void video.play();
        timer = window.setInterval(async () => {
          const found = await detector.detect(video).catch(() => []);
          if (found[0]?.rawValue) {
            onCode(found[0].rawValue);
            setOpen(false);
          }
        }, DETECT_EVERY_MS);
      })
      .catch(() => {
        setMessage("The camera did not start. Type the code instead.");
        setOpen(false);
      });

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [open, onCode]);

  if (!supported) {
    return (
      <p className="text-body-sm text-muted">
        This browser cannot read barcodes with the camera. Type the code instead.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <Button
        type="button"
        variant="secondary"
        className="w-fit"
        onClick={() => {
          setMessage(null);
          setOpen((current) => !current);
        }}
      >
        {open ? "Stop the camera" : "Scan with the camera"}
      </Button>
      {open && (
        <video
          ref={videoRef}
          muted
          playsInline
          aria-label="Camera view"
          className="aspect-video w-full max-w-md rounded-md border border-hairline bg-ink"
        />
      )}
      {message && (
        <p className="text-body-sm text-error-strong" role="alert">
          {message}
        </p>
      )}
    </div>
  );
}
