import type { ReactNode } from "react";
import CommercialFacilityProfile from "@/components/profile/CommercialFacilityProfile";
import type { ProviderRecord } from "@/lib/providers/resolver";

export default function GenericProviderProfile({ provider, from, thoughtsSection }: { provider: ProviderRecord; from?: string; thoughtsSection?: ReactNode }) {
  return <CommercialFacilityProfile provider={provider} from={from} thoughtsSection={thoughtsSection} />;
}
