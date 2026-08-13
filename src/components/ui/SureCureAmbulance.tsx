import { cn } from "@/lib/utils";

export interface SureCureAmbulanceProps {
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

const sizes = {
  sm: "h-[24px] w-[58px]",
  md: "h-[48px] w-[116px]",
  lg: "h-[64px] w-[154px]",
};

export default function SureCureAmbulance({ size = "md", animated = true, className }: SureCureAmbulanceProps) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 180 76" className={cn("surecure-ambulance overflow-visible", sizes[size], animated && "surecure-ambulance--animated", className)}>
    <g className="surecure-ambulance__lines" fill="none" stroke="#C93635" strokeLinecap="round">
      <path className="surecure-speed-line surecure-speed-line--one" d="M8 23h45" strokeWidth="6" />
      <path className="surecure-speed-line surecure-speed-line--two" d="M0 36h61" strokeWidth="6" />
      <path className="surecure-speed-line surecure-speed-line--three" d="M17 49h39" strokeWidth="6" />
    </g>

    <g className="surecure-ambulance__vehicle">
      {/* Compact, solid side-view emergency van */}
      <path d="M57 20c0-4 3-7 7-7h58c4 0 7 3 7 7v10h14c5 0 9 2 12 6l13 17c2 2 3 5 3 8v2h-17a14 14 0 0 0-27 0H94a14 14 0 0 0-27 0H53V25c0-3 1-5 4-5Z" fill="#C93635" />
      <path d="M132 34h11c4 0 7 2 10 5l10 13h-31Z" fill="#FFFFFF" opacity=".94" />
      <path d="M143 35v17" stroke="#C93635" strokeWidth="3" />

      {/* White medical cross */}
      <path d="M86 25h10v10h10v10H96v10H86V45H76V35h10Z" fill="#FFFFFF" />

      {/* Minimal body details */}
      <path d="M58 56h69" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity=".42" />
      <rect x="137" y="56" width="12" height="3" rx="1.5" fill="#8F2424" opacity=".72" />
      <circle cx="166" cy="57" r="3" fill="#FFF1B8" />

      {/* Roof beacon */}
      <path d="M101 13h21" stroke="#8F2424" strokeWidth="2.5" strokeLinecap="round" />
      <path className="surecure-ambulance__beacon-glow" d="M105 12V8c0-4 3-7 7-7s7 3 7 7v4Z" fill="#C93635" opacity=".24" />
      <path className="surecure-ambulance__beacon" d="M107 12V8c0-3 2-5 5-5s5 2 5 5v4Z" fill="#F04444" />

      {/* Simple solid wheels */}
      <g className="surecure-ambulance__wheel"><circle cx="81" cy="63" r="11" fill="#202524" /><circle cx="81" cy="63" r="4" fill="#F0F2F1" /></g>
      <g className="surecure-ambulance__wheel"><circle cx="140" cy="63" r="11" fill="#202524" /><circle cx="140" cy="63" r="4" fill="#F0F2F1" /></g>
    </g>
  </svg>;
}
