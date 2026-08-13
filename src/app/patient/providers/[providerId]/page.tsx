import { notFound } from "next/navigation";
import { getProviderById } from "@/lib/providers/resolver.server";
import PatientProviderProfile from "@/components/patient/providers/PatientProviderProfile";
import ProfileThoughtsSection from "@/components/profile/ProfileThoughtsSection";

interface PageProps {
  params: Promise<{ providerId: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
}

export default async function PatientProviderPage({ params, searchParams }: PageProps) {
  const { providerId } = await params;
  const sp = await searchParams;
  const from = typeof sp.from === "string" ? sp.from : undefined;
  const provider = await getProviderById(providerId);

  if (!provider) notFound();

  return (
    <PatientProviderProfile
      provider={provider}
      from={from}
      thoughtsSection={<ProfileThoughtsSection authorId={provider.id} name={provider.name} />}
    />
  );
}
