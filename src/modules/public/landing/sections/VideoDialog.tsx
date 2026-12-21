"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// The design's "video" is an animated drawing, so there is no media file to stream.
export function VideoDialog() {
  return (
    <Dialog>
      <DialogTrigger
        aria-label="Play the 2-minute product overview"
        className="absolute top-1/2 left-1/2 flex size-20 -translate-1/2 items-center justify-center rounded-full bg-site-amber text-ink shadow-float"
      >
        <Play className="size-8 fill-current" aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogTitle>StockFlow in 2 minutes · dock to doorstep</DialogTitle>
        <Image
          src="/website/overview.svg"
          alt="Animated supply chain: a truck drives from the supplier factory to the warehouse, boxes ride a conveyor past a scanner, and a van delivers to a shop"
          width={773}
          height={553}
          unoptimized
          className="w-full"
        />
      </DialogContent>
    </Dialog>
  );
}
