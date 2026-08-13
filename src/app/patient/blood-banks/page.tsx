import { Suspense } from "react";
import BloodBanksPageClient from "./BloodBanksPageClient";

export default function BloodBanksPage() {
  return <Suspense fallback={<BloodBanksPageSkeleton />}><BloodBanksPageClient /></Suspense>;
}

function BloodBanksPageSkeleton() {
  return <div className="p-4 sm:p-6"><div className="h-5 w-44 animate-pulse rounded bg-[#E9E4DA]" /><div className="mt-4 flex gap-4 overflow-hidden">{[1, 2].map(item => <div key={item} className="h-[230px] w-[340px] shrink-0 animate-pulse rounded-[18px] bg-[#E9E4DA]" />)}</div><div className="mt-5 flex gap-2">{[1, 2, 3].map(item => <div key={item} className="h-9 w-28 animate-pulse rounded-[9px] bg-[#E9E4DA]" />)}</div><div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{[1, 2, 3].map(item => <div key={item} className="h-[390px] animate-pulse rounded-[18px] bg-[#E9E4DA]" />)}</div></div>;
}
