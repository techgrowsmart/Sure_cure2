import Link from "next/link";
import BrandLogo from "@/components/shared/BrandLogo";

export default function SidebarBrand({ href, label = "SureCure home" }: { href: string; label?: string }) {
  return <div className="flex h-[64px] w-full items-center justify-center border-b border-[#E9E4DA] px-2 md:justify-start md:px-5"><Link href={href} aria-label={label} data-testid="surecure-brand"><BrandLogo compactOnMobile /></Link></div>;
}
