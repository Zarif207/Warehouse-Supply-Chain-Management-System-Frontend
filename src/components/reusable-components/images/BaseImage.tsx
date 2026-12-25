"use client";

import { ImageOff } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type TBaseImageProps = Omit<ImageProps, "src" | "alt" | "fill" | "width" | "height" | "sizes"> & {
  src: ImageProps["src"] | null | undefined;
  alt: string;
  // The width the image takes on screen, such as "64px" or "(min-width: 1024px) 33vw, 100vw".
  sizes: string;
  // Shown when there is no image or it fails to load. The default is a neutral icon.
  fallback?: ReactNode;
  // The box: give it a size or an aspect ratio. The image fills it.
  className?: string;
  imageClassName?: string;
};

export function BaseImage(props: TBaseImageProps) {
  const { src, alt, fallback, className, imageClassName, unoptimized, onError, ...rest } = props;
  // Remember which image failed, so a new `src` gets its own try.
  const [failedSrc, setFailedSrc] = useState<TBaseImageProps["src"]>(null);

  return (
    <div className={cn("relative overflow-hidden bg-surface-strong", className)}>
      {src && src !== failedSrc ? (
        <Image
          {...rest}
          src={src}
          alt={alt}
          fill
          unoptimized={unoptimized ?? isRemote(src)}
          className={cn("object-cover", imageClassName)}
          onError={(event) => {
            setFailedSrc(src);
            onError?.(event);
          }}
        />
      ) : (
        (fallback ?? <DefaultFallback alt={alt} />)
      )}
    </div>
  );
}

function DefaultFallback(props: { alt: string }) {
  const { alt } = props;
  const label = alt === "" ? { "aria-hidden": true } : { role: "img", "aria-label": alt };
  return (
    <div className="flex size-full items-center justify-center text-muted-soft" {...label}>
      <ImageOff className="size-1/3 max-h-10 max-w-10" aria-hidden="true" />
    </div>
  );
}

// Next.js throws for a remote host that is not listed in `images.remotePatterns`. Records can hold
// any URL, so remote images skip the optimizer instead of breaking the page.
function isRemote(src: ImageProps["src"]) {
  return typeof src === "string" && /^(https?:)?\/\//.test(src);
}
