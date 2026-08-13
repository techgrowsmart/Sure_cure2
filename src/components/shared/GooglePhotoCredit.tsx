import type { GooglePhotoAttribution } from "@/lib/google-places/types";

export default function GooglePhotoCredit({ attributions }: { attributions: GooglePhotoAttribution[] }) {
  if (attributions.length === 0) return null;
  return (
    <span className="absolute bottom-1 right-1 rounded bg-black/65 px-1.5 py-0.5 text-[9px] text-white">
      Photo by{" "}
      {attributions.map((attribution, index) => (
        <span key={`${attribution.displayName}-${index}`}>
          {index > 0 && ", "}
          {attribution.uri ? <a href={attribution.uri} target="_blank" rel="noreferrer" className="underline">{attribution.displayName}</a> : attribution.displayName}
        </span>
      ))}
    </span>
  );
}
