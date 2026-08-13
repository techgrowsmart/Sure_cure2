"use client";

import type { ReactNode } from "react";
import { ProviderRecord } from "@/lib/providers/resolver";
import GenericProviderProfile from "./GenericProviderProfile";
import HumanDoctorPublicProfile from "./HumanDoctorPublicProfile";
import VeterinaryProfile from "@/components/profile/veterinary/VeterinaryProfile";
import MedicalRepPublicProfile from "@/components/medical-representative/MedicalRepPublicProfile";

export default function PatientProviderProfile({
  provider,
  from,
  thoughtsSection,
}: {
  provider: ProviderRecord;
  from?: string;
  thoughtsSection?: ReactNode;
}) {
  if (provider.entityType === "doctor") return <HumanDoctorPublicProfile provider={provider} from={from} thoughtsSection={thoughtsSection} />;
  if (provider.entityType === "veterinarian") return <VeterinaryProfile provider={provider} thoughtsSection={thoughtsSection} />;
  if (provider.entityType === "medical-representative") return <MedicalRepPublicProfile provider={provider} from={from} thoughtsSection={thoughtsSection} />;

  return <GenericProviderProfile provider={provider} from={from} thoughtsSection={thoughtsSection} />;
}
