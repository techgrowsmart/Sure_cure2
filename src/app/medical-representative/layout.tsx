"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSession } from "@/lib/prototype-auth";
import MedicalRepSidebar from "@/components/medical-representative/shared/MedicalRepSidebar";
import MedicalRepHeader from "@/components/medical-representative/shared/MedicalRepHeader";
import AuthenticatedWorkspaceShell from "@/components/shared/AuthenticatedWorkspaceShell";

export default function MedicalRepresentativeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== "medical-representative") {
      router.push("/login");
    }
  }, [router]);

  if (pathname.startsWith("/medical-representative/onboarding")) return children;

  return <AuthenticatedWorkspaceShell role="medical-representative" sidebar={<MedicalRepSidebar />} header={<MedicalRepHeader />}>{children}</AuthenticatedWorkspaceShell>;
}
