import { Sparkles } from "lucide-react";

export type SpotlightWorkspaceRole = "doctor" | "vendor" | "ambulance" | "medical-representative";
export function getSpotlightNavigationItem(role: SpotlightWorkspaceRole) {
  return { href: `/${role}/spotlight`, label: "Spotlight", icon: Sparkles } as const;
}
