import { Sparkles } from "lucide-react";

export default function SpotlightBadge({ sponsored = true }: { sponsored?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#E6DDC9] bg-[#FDF9F1] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8A7B50]">
      <Sparkles className="h-3 w-3" /> SPOTLIGHT {sponsored && <span className="font-normal text-[#A6976E]">· Sponsored</span>}
    </span>
  );
}
