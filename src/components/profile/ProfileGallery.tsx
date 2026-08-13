"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import DiscoveryImage from "@/components/shared/DiscoveryImage";

export default function ProfileGallery({ images, name, entityType }: { images: string[]; name: string; entityType: string }) {
  const unique = [...new Set(images)].slice(0, 5);
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!active) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setActive(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [active]);
  if (!unique.length) return null;
  return (
    <section aria-labelledby="gallery-heading">
      <h2 id="gallery-heading" className="text-[19px] font-semibold tracking-[-0.02em] text-[#141716]">Gallery</h2>
      <div className="mt-4 grid h-[320px] min-w-0 grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-[18px] sm:grid-cols-4">
        {unique.map((src, index) => (
          <button key={src} type="button" onClick={() => setActive(src)} className={`relative min-w-0 overflow-hidden bg-[#E9E4DA] ${index === 0 ? "col-span-2 row-span-2" : ""}`} aria-label={`Open ${name} gallery image ${index + 1}`}>
            <DiscoveryImage src={src} entityType={entityType} alt={`${name} gallery ${index + 1}`} fill sizes={index === 0 ? "(max-width: 768px) 100vw, 50vw" : "25vw"} className="object-cover transition duration-300 hover:scale-[1.025]" />
          </button>
        ))}
      </div>
      {active && <div role="dialog" aria-modal="true" aria-label={`${name} image preview`} className="fixed inset-0 z-[120] flex items-center justify-center bg-[#071914]/90 p-5" onClick={() => setActive(null)}><button type="button" className="absolute right-5 top-5 rounded-full bg-white p-2 text-[#173F38]" onClick={() => setActive(null)} aria-label="Close gallery"><X className="h-5 w-5" /></button><div className="relative h-[min(76vh,760px)] w-[min(92vw,1100px)] overflow-hidden rounded-[18px]" onClick={(event) => event.stopPropagation()}><DiscoveryImage src={active} entityType={entityType} alt={`${name} enlarged gallery image`} fill sizes="92vw" className="object-contain" /></div></div>}
    </section>
  );
}
