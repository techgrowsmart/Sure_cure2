"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSession } from "@/lib/prototype-auth";
import DoctorSidebar from "@/components/doctor/shared/DoctorSidebar";
import DoctorHeader from "@/components/doctor/shared/DoctorHeader";
import AuthenticatedWorkspaceShell from "@/components/shared/AuthenticatedWorkspaceShell";

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== "doctor") {
      router.push("/login");
    }
  }, [router]);

  if (pathname.startsWith("/doctor/onboarding")) return children;

  return <AuthenticatedWorkspaceShell role="doctor" sidebar={<DoctorSidebar />} header={<DoctorHeader />}>{children}</AuthenticatedWorkspaceShell>;
}
