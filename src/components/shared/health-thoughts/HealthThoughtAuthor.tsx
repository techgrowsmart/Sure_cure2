"use client";

import { BadgeCheck } from "lucide-react";
import Avatar from "@/components/shared/Avatar";
import type { DemoHealthThought } from "@/data/demo/healthThoughts";

export default function HealthThoughtAuthor({ thought, following, onFollow, compact = false }: { thought: DemoHealthThought; following: boolean; onFollow: () => void; compact?: boolean }) {
  return <div className="flex min-w-0 items-center gap-2.5"><Avatar src={thought.authorImage} name={thought.author} size={compact ? "xs" : "sm"} /><div className="min-w-0 flex-1"><div className="flex items-center gap-1"><span className="truncate text-[12px] font-semibold text-[#141716]">{thought.author}</span>{thought.verified && <BadgeCheck className="h-3.5 w-3.5 shrink-0 fill-[#DCE9E6] text-[#173F38]" />}</div><p className="truncate text-[10px] text-[#68645C]">{thought.authorType} · {thought.timestamp}</p></div><button type="button" onClick={onFollow} className="shrink-0 text-[10px] font-semibold text-[#173F38] hover:underline">{following ? "Following" : "Follow"}</button></div>;
}
