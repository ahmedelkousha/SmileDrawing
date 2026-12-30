"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

const FALLBACK_SRC = "/images/services/clinic-interior.jpeg";

type SmartImageProps = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
};

/**
 * next/image wrapper that swaps to a local fallback if a remote/media URL fails
 * to load (Firestore content can point at external images).
 */
export function SmartImage({ src, alt, ...props }: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolved = failedSrc === src ? FALLBACK_SRC : src;

  return (
    <Image
      {...props}
      src={resolved}
      alt={alt}
      unoptimized
      onError={() => {
        if (src !== FALLBACK_SRC) setFailedSrc(src);
      }}
    />
  );
}
