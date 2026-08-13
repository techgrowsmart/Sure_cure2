import { notFound } from "next/navigation";
import { getProviderById } from "@/lib/providers/resolver.server";
import CommercialFacilityProfile from "@/components/profile/CommercialFacilityProfile";
import ProfileThoughtsSection from "@/components/profile/ProfileThoughtsSection";

export default async function PetBusinessProfilePage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = await params;
  const provider = await getProviderById(businessId);
  if (!provider || !provider.entityType.startsWith("pet-")) notFound();
  return <CommercialFacilityProfile provider={provider} from="pet-care" thoughtsSection={<ProfileThoughtsSection authorId={provider.id} name={provider.name} />} />;
}
