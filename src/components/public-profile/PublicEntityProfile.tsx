import type { ProviderRecord } from "@/lib/providers/resolver";
import PatientProviderProfile from "@/components/patient/providers/PatientProviderProfile";
import ProfileThoughtsSection from "@/components/profile/ProfileThoughtsSection";

export default function PublicEntityProfile({
  provider,
  from,
}: {
  provider: ProviderRecord;
  from?: string;
}) {
  return (
    <PatientProviderProfile
      provider={provider}
      from={from}
      thoughtsSection={<ProfileThoughtsSection authorId={provider.id} name={provider.name} />}
    />
  );
}
