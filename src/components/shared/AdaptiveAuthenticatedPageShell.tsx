"use client";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import AuthenticatedWorkspaceShell from "./AuthenticatedWorkspaceShell";
import PatientSidebar from "@/components/patient/shared/PatientSidebar";
import PatientHeader from "@/components/patient/shared/PatientHeader";
import DoctorSidebar from "@/components/doctor/shared/DoctorSidebar";
import DoctorHeader from "@/components/doctor/shared/DoctorHeader";
import VendorSidebar from "@/components/vendor/shared/VendorSidebar";
import VendorHeader from "@/components/vendor/shared/VendorHeader";
import AmbulanceSidebar from "@/components/ambulance/shared/AmbulanceSidebar";
import AmbulanceHeader from "@/components/ambulance/shared/AmbulanceHeader";
import MedicalRepSidebar from "@/components/medical-representative/shared/MedicalRepSidebar";
import MedicalRepHeader from "@/components/medical-representative/shared/MedicalRepHeader";
import { PatientProfileProvider } from "@/lib/patient/use-patient-profile";
import { PatientLocationProvider } from "@/lib/patient/use-patient-location";
import SOSCareProvider from "@/components/shared/sos/SOSCareProvider";
import GlobalSOSRibbon from "@/components/patient/sos/GlobalSOSRibbon";

const ownedPrefixes = ["/patient", "/doctor", "/vendor", "/ambulance", "/medical-representative"];
const publicPrefixes = ["/login", "/register", "/select-role", "/dev"];
export default function AdaptiveAuthenticatedPageShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const session = usePrototypeSession();
  if (!session?.authenticated || pathname === "/" || ownedPrefixes.some(prefix => pathname === prefix || pathname.startsWith(`${prefix}/`)) || publicPrefixes.some(prefix => pathname === prefix || pathname.startsWith(`${prefix}/`))) return children;
  if (session.role === "patient") return <PatientProfileProvider><PatientLocationProvider><SOSCareProvider><AuthenticatedWorkspaceShell role="patient" sidebar={<Suspense fallback={<aside className="w-14 md:w-[var(--patient-sidebar-width)]" />}><PatientSidebar /></Suspense>} header={<PatientHeader />}><GlobalSOSRibbon />{children}</AuthenticatedWorkspaceShell></SOSCareProvider></PatientLocationProvider></PatientProfileProvider>;
  if (session.role === "doctor") return <AuthenticatedWorkspaceShell role="doctor" sidebar={<DoctorSidebar />} header={<DoctorHeader />}>{children}</AuthenticatedWorkspaceShell>;
  if (session.role === "vendor") return <AuthenticatedWorkspaceShell role="vendor" sidebar={<VendorSidebar />} header={<VendorHeader />}>{children}</AuthenticatedWorkspaceShell>;
  if (session.role === "ambulance") return <AuthenticatedWorkspaceShell role="ambulance" sidebar={<AmbulanceSidebar />} header={<AmbulanceHeader />}>{children}</AuthenticatedWorkspaceShell>;
  return <AuthenticatedWorkspaceShell role="medical-representative" sidebar={<MedicalRepSidebar />} header={<MedicalRepHeader />}>{children}</AuthenticatedWorkspaceShell>;
}
