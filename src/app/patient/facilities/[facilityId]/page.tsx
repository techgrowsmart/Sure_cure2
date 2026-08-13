import { notFound } from "next/navigation";
import { getProviderById } from "@/lib/providers/resolver.server";
import CommercialFacilityProfile from "@/components/profile/CommercialFacilityProfile";
import ProfileThoughtsSection from "@/components/profile/ProfileThoughtsSection";

export default async function FacilityProfilePage({ params, searchParams }: { params: Promise<{ facilityId: string }>; searchParams: Promise<{ from?: string | string[] }> }) {
  const { facilityId } = await params;
  const query = await searchParams;
  const provider = await getProviderById(facilityId);
  if (!provider || provider.entityType === "doctor" || provider.entityType === "veterinarian") notFound();
  return <CommercialFacilityProfile provider={provider} from={typeof query.from === "string" ? query.from : undefined} thoughtsSection={<ProfileThoughtsSection authorId={provider.id} name={provider.name} />} />;
}
