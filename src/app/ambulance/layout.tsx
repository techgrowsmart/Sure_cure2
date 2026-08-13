"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSession } from "@/lib/prototype-auth";
import AmbulanceSidebar from "@/components/ambulance/shared/AmbulanceSidebar";
import AmbulanceHeader from "@/components/ambulance/shared/AmbulanceHeader";
import AuthenticatedWorkspaceShell from "@/components/shared/AuthenticatedWorkspaceShell";

export default function AmbulanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== "ambulance") {
      router.push("/login");
    }
  }, [router]);

  if (pathname.startsWith("/ambulance/onboarding")) return children;

  return <AuthenticatedWorkspaceShell role="ambulance" sidebar={<AmbulanceSidebar />} header={<AmbulanceHeader />}>{children}</AuthenticatedWorkspaceShell>;
}
