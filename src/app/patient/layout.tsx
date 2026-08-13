"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSession } from "@/lib/prototype-auth";
import PatientSidebar from "@/components/patient/shared/PatientSidebar";
import PatientHeader from "@/components/patient/shared/PatientHeader";
import AuthenticatedWorkspaceShell from "@/components/shared/AuthenticatedWorkspaceShell";
import SOSCareProvider from "@/components/shared/sos/SOSCareProvider";
import GlobalSOSRibbon from "@/components/patient/sos/GlobalSOSRibbon";
import { shouldShowGlobalSOSRibbon } from "@/lib/sos/visibility";
import { PatientProfileProvider } from "@/lib/patient/use-patient-profile";
import { PatientLocationProvider } from "@/lib/patient/use-patient-location";

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== "patient") {
      router.push("/login");
    }
  }, [router]);

  if (pathname.startsWith("/patient/onboarding")) return children;

  return (
    <PatientProfileProvider>
      <PatientLocationProvider>
        <SOSCareProvider>
          <AuthenticatedWorkspaceShell
          role="patient"
          sidebar={
            <Suspense
              fallback={
                <aside className="hidden w-[260px] shrink-0 bg-[#F7F6F1] border-r border-[#C8CAC5] md:flex flex-col" />
              }
            >
              <PatientSidebar />
            </Suspense>
          }
          header={<PatientHeader />}
        >
          {shouldShowGlobalSOSRibbon(pathname) && <GlobalSOSRibbon />}
          {children}
        </AuthenticatedWorkspaceShell>
        </SOSCareProvider>
      </PatientLocationProvider>
    </PatientProfileProvider>
  );
}
