"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { getFallbackForEntityType } from "@/lib/media/discovery-images";

type DiscoveryImageProps = Omit<ImageProps, "src" | "onError"> & {
  src: string;
  entityType: string;
};

export default function DiscoveryImage({ src, entityType, alt, ...props }: DiscoveryImageProps) {
  const fallback = getFallbackForEntityType(entityType);
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const activeSrc = src === erroredSrc ? fallback : src || fallback;

  return (
    <Image
      {...props}
      src={activeSrc}
      alt={alt}
      onError={() => setErroredSrc(src)}
    />
  );
}
