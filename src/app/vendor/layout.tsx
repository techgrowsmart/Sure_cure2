"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSession } from "@/lib/prototype-auth";
import VendorSidebar from "@/components/vendor/shared/VendorSidebar";
import VendorHeader from "@/components/vendor/shared/VendorHeader";
import AuthenticatedWorkspaceShell from "@/components/shared/AuthenticatedWorkspaceShell";

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== "vendor") {
      router.push("/login");
    }
  }, [router]);

  if (pathname.startsWith("/vendor/onboarding")) return children;

  return <AuthenticatedWorkspaceShell role="vendor" sidebar={<VendorSidebar />} header={<VendorHeader />}>{children}</AuthenticatedWorkspaceShell>;
}
