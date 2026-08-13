"use client";

import SOSButton from "@/components/shared/sos/SOSButton";
import SureCureAmbulance from "@/components/ui/SureCureAmbulance";

export default function GlobalSOSRibbon() {
  return (
    <aside aria-label="Emergency care access" className="min-w-0 px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="emergency-heartbeat-ribbon min-w-0 overflow-hidden rounded-[16px] border border-[#E9C9C4] bg-[#FFF9F7] px-4 py-2.5 sm:px-5 sm:py-2">
        <div className="flex min-h-[58px] min-w-0 flex-wrap items-center gap-x-4 gap-y-2 sm:flex-nowrap">
          <div className="flex w-[126px] shrink-0 items-center sm:w-[160px]" aria-hidden="true">
            <SureCureAmbulance size="lg" animated />
          </div>
          <div className="min-w-0 flex-1 basis-[180px]">
            <p className="text-[14px] font-semibold text-[#141716]">Need urgent medical help?</p>
            <p className="mt-0.5 text-[12px] text-[#68645C]">Nearby emergency services are ready.</p>
          </div>
          <SOSButton className="ml-auto w-full shrink-0 sm:w-auto" />
        </div>
      </div>
    </aside>
  );
}
