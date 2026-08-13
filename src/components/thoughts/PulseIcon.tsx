import { HeartPulse, Focus, HandHeart, Sprout, CircleDotDashed } from "lucide-react";
import type { ThoughtPulse } from "@/types/thoughts";

const icons = { heartbeat: HeartPulse, clear: Focus, backing: HandHeart, uplift: Sprout, grateful: CircleDotDashed };
export const pulseMeta: Record<ThoughtPulse, { label: string; meaning: string; color: string; surface: string }> = {
  heartbeat: { label: "Heartbeat", meaning: "This matters to me", color: "#A94858", surface: "#FBECEF" },
  clear: { label: "Clear", meaning: "This helped me understand", color: "#8A6A28", surface: "#FBF2DD" },
  backing: { label: "Backing", meaning: "I stand behind this", color: "#276B65", surface: "#E6F3F0" },
  uplift: { label: "Uplift", meaning: "This encouraged me", color: "#3F704C", surface: "#EAF4EA" },
  grateful: { label: "Grateful", meaning: "Appreciated", color: "#756132", surface: "#F3EFE2" },
};

export default function PulseIcon({ pulse, className = "h-4 w-4" }: { pulse: ThoughtPulse; className?: string }) {
  const Icon = icons[pulse];
  return <Icon className={className} aria-hidden="true" />;
}
