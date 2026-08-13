import VerificationForm from "@/components/auth/VerificationForm";
import { redirect } from "next/navigation";
import { publicFeatures } from "@/lib/public-features";

export default async function RegisterVerifyPage({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  if (!publicFeatures.prototypeRegistration) redirect("/login");
  const { role } = await searchParams;
  return <VerificationForm requestedRole={role} />;
}
