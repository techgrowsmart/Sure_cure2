"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordField({ id, label, value, onChange, error, describedBy }: { id: string; label: string; value: string; onChange: (value: string) => void; error?: string; describedBy?: string }) {
  const [visible, setVisible] = useState(false);
  return <div><label htmlFor={id} className="mb-2 block text-[13px] font-medium text-[#141716]">{label}</label><div className="relative"><input id={id} type={visible ? "text" : "password"} value={value} onChange={(event) => onChange(event.target.value)} autoComplete="new-password" aria-invalid={Boolean(error)} aria-describedby={describedBy} className="h-12 w-full rounded-[10px] border border-[#C8CAC5] bg-white px-4 pr-11 text-[14px] outline-none transition-all duration-150 focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6]" /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#68645C] hover:bg-[#EFEDE7]">{visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>{error && <p className="mt-1.5 text-[12px] text-[#C93635]">{error}</p>}</div>;
}
