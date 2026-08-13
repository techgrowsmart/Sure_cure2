import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import RegistrationForm from "@/components/auth/RegistrationForm";
import RegistrationProgress from "@/components/auth/RegistrationProgress";
import { redirect } from "next/navigation";
import { publicFeatures } from "@/lib/public-features";

export default function RegisterPage() {
  if (!publicFeatures.prototypeRegistration) redirect("/login");
  return <AuthShell><RegistrationProgress current={1} /><div className="mb-8"><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#173F38]">Create account</p><h2 className="text-[30px] font-semibold tracking-[-0.035em] text-[#141716]">Create your SureCure account</h2><p className="mt-2 text-[14px] text-[#57544E]">It only takes a minute to get started.</p></div><RegistrationForm /><p className="mt-6 text-center text-[13px] text-[#57544E]">Already have an account? <Link href="/login" className="font-semibold text-[#173F38] hover:underline">Sign In</Link></p></AuthShell>;
}
