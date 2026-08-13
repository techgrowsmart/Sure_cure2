"use client";
import { useRef } from "react";

export default function OtpInput({ value, onChange, error }: { value: string; onChange: (value: string) => void; error?: string }) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length: 6 }, (_, index) => value[index] ?? "");
  const update = (index: number, digit: string) => { const next = [...digits]; next[index] = digit.replace(/\D/g, "").slice(-1); onChange(next.join("")); if (digit && index < 5) refs.current[index + 1]?.focus(); };
  return <div><div className="flex gap-2 sm:gap-3" onPaste={(event) => { const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6); if (pasted) { event.preventDefault(); onChange(pasted); refs.current[Math.min(pasted.length, 5)]?.focus(); } }}>{digits.map((digit, index) => <input key={index} ref={(element) => { refs.current[index] = element; }} value={digit} onChange={(event) => update(index, event.target.value)} onKeyDown={(event) => { if (event.key === "Backspace" && !digit && index > 0) refs.current[index - 1]?.focus(); }} inputMode="numeric" autoComplete={index === 0 ? "one-time-code" : "off"} aria-label={`Verification digit ${index + 1}`} aria-invalid={Boolean(error)} maxLength={1} className="h-12 min-w-0 flex-1 rounded-[10px] border border-[#C8CAC5] bg-white text-center text-[18px] font-semibold text-[#173F38] outline-none focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6] sm:h-14" />)}</div>{error && <p className="mt-2 text-[12px] text-[#C93635]">{error}</p>}</div>;
}
