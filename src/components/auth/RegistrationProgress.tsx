import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Account", "Role", "Verify", "Setup"];

export default function RegistrationProgress({ current }: { current: number }) {
  return (
    <div aria-label={`Registration step ${current} of 4`} className="mb-8">
      <div className="mb-3 flex items-center justify-between gap-2 md:hidden"><span className="text-[12px] font-semibold text-[#173F38]">Step {current} of 4</span><span className="text-[12px] text-[#68645C]">{steps[current - 1]}</span></div>
      <div className="h-1 overflow-hidden rounded-full bg-[#E9E4DA] md:hidden"><div className="h-full rounded-full bg-[#173F38] transition-all duration-150" style={{ width: `${current * 25}%` }} /></div>
      <ol className="hidden items-center md:flex">
        {steps.map((step, index) => {
          const number = index + 1;
          const complete = number < current;
          const active = number === current;
          return <li key={step} className={cn("flex items-center", index < steps.length - 1 && "flex-1")}><span className={cn("flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-semibold", complete || active ? "border-[#173F38] bg-[#173F38] text-white" : "border-[#C8CAC5] text-[#68645C]")}>{complete ? <Check className="h-3.5 w-3.5" /> : number}</span><span className={cn("ml-2 text-[12px]", active ? "font-semibold text-[#173F38]" : "text-[#68645C]")}>{step}</span>{index < steps.length - 1 && <span className={cn("mx-4 h-px flex-1", complete ? "bg-[#173F38]" : "bg-[#DDDCD7]")} />}</li>;
        })}
      </ol>
    </div>
  );
}
