"use client";

import { useState } from "react";
import Image from "next/image";

const fallback = "/demo/health-thoughts/editorial-fallback.png";

export default function ThoughtImage({ src, alt, className = "" }: { src?: string; alt: string; className?: string }) {
  const [source, setSource] = useState(src || fallback);
  return <Image src={source} alt={alt} fill sizes="(min-width: 1280px) 390px, 100vw" className={`object-cover ${className}`} onError={() => { if (source !== fallback) setSource(fallback); }} />;
}
