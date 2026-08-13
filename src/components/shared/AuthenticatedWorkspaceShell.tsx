import type { UserRole } from "@/types";
import HealthThoughtsRail from "@/components/shared/health-thoughts/HealthThoughtsRail";
import WorkspaceSessionBridge from "@/components/shared/WorkspaceSessionBridge";

export default function AuthenticatedWorkspaceShell({ sidebar, header, role, children, hideHealthThoughts = false }: { sidebar: React.ReactNode; header: React.ReactNode; role: UserRole; children: React.ReactNode; hideHealthThoughts?: boolean }) {
  return <div data-app-shell data-role={role} className="flex min-h-[100dvh] min-w-0 items-start bg-[#F8F7F3]"><WorkspaceSessionBridge role={role} /><div data-app-sidebar className="contents">{sidebar}</div><div className="min-w-0 flex-1"><div data-app-header className="sticky top-0 z-50 min-w-0">{header}</div><div className="flex min-w-0 items-start"><main className="min-w-0 max-w-full flex-1">{children}</main>{!hideHealthThoughts && <div data-thoughts-rail className="contents"><HealthThoughtsRail role={role} /></div>}</div></div></div>;
}
