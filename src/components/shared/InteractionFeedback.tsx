"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

export default function InteractionFeedback() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const showFeedback = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      setMessage(detail);
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => setMessage(null), 3000);
    };

    window.addEventListener("surecure:feedback", showFeedback);
    return () => {
      window.removeEventListener("surecure:feedback", showFeedback);
      if (timeout) clearTimeout(timeout);
    };
  }, []);

  if (!message) return null;

  return (
    <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-[100] flex max-w-sm items-center gap-3 rounded-[10px] border border-[#B9D5CF] bg-white px-4 py-3 text-[14px] text-[#173F38] shadow-lg">
      <CheckCircle2 className="h-5 w-5 shrink-0" />
      <span className="font-medium">{message}</span>
      <button type="button" onClick={() => setMessage(null)} aria-label="Dismiss notification" className="ml-2 rounded p-1 hover:bg-[#E9E4DA]">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
