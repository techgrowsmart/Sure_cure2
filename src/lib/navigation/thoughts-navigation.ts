import { HeartPulse } from "lucide-react";
import type { SpotlightWorkspaceRole } from "./spotlight-navigation";
export function getThoughtsNavigationItem(role: SpotlightWorkspaceRole) { return { href: role === "doctor" ? "/doctor/health-thoughts" : `/${role}/thoughts`, label: "Thoughts", icon: HeartPulse } as const; }
