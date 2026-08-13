import { notFound } from "next/navigation";
import { getProviderById } from "@/lib/providers/resolver.server";
import PublicEntityProfile from "@/components/public-profile/PublicEntityProfile";

export default async function PublicProviderPage({ params, searchParams }: { params: Promise<{ providerId: string }>; searchParams: Promise<{ from?: string | string[] }> }) {
  const { providerId } = await params;
  const sp = await searchParams;
  const from = typeof sp.from === "string" ? sp.from : undefined;
  const provider = await getProviderById(providerId);
  if (!provider) notFound();
  return <PublicEntityProfile provider={provider} from={from} />;
}
